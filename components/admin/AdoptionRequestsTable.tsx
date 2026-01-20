
import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { AdoptionRequest } from '../../types';
import { supabase } from '../../lib/supabaseClient';
import { Search, Check, X, Eye, LoaderCircle, RefreshCw } from 'lucide-react';
import AdoptionRequestDetailModal from './AdoptionRequestDetailModal';

// FIX: Wrap Checkbox component in React.forwardRef to allow passing a ref to the underlying input element.
const Checkbox = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>((props, ref) => (
  <input
    type="checkbox"
    ref={ref}
    className="w-4 h-4 rounded bg-slate-200 dark:bg-slate-600 border-slate-300 dark:border-slate-500 text-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 focus:ring-offset-white dark:focus:ring-offset-slate-800"
    {...props}
  />
));

const getStatusBadge = (status: AdoptionRequest['status']) => {
  switch (status) {
    case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
    case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
    case 'reviewed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
    case 'declined': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
    default: return 'bg-slate-100 text-slate-800 dark:bg-slate-900/50 dark:text-slate-300';
  }
};

const AdoptionRequestCard: React.FC<{
  request: AdoptionRequest;
  isSelected: boolean;
  onSelect: () => void;
  onView: (request: AdoptionRequest) => void;
}> = ({ request, isSelected, onSelect, onView }) => {
  return (
    <div className={`p-4 rounded-lg border ${isSelected ? 'bg-slate-200 dark:bg-slate-700/80 border-indigo-500' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'}`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Checkbox checked={isSelected} onChange={onSelect} />
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-200">{request.pets?.name || 'Unknown Pet'}</p>
              <p className="text-xs text-slate-500">Applicant: {request.applicant_name}</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Date: {new Date(request.created_at).toLocaleDateString()}
          </p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(request.status)}`}>
          {request.status}
        </span>
      </div>
      <div className="flex justify-end mt-4">
        <button onClick={() => onView(request)} className="text-indigo-500 hover:underline text-xs font-semibold flex items-center gap-1">
          <Eye size={14} /> View Application
        </button>
      </div>
    </div>
  );
};

const AdoptionRequestsTable: React.FC = () => {
  const [requests, setRequests] = useState<AdoptionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<AdoptionRequest | null>(null);
  const headerCheckboxRef = useRef<HTMLInputElement>(null);

  const fetchRequests = useCallback(async (isBackground = false) => {
    if (!isBackground) setLoading(true);
    setError(null);

    try {
      // Try the secure RPC first
      const { data: rpcData, error: rpcError } = await supabase.rpc('get_all_adoption_requests');

      if (!rpcError) {
        const formattedData = rpcData.map((r: any) => ({
          ...r,
          pets: r.pet_name ? { name: r.pet_name } : null,
        }));
        setRequests(formattedData as AdoptionRequest[]);
        if (!isBackground) setLoading(false);
        return;
      }

      console.warn('RPC get_all_adoption_requests failed, attempting direct fallback...', rpcError);

      // Fallback: Direct select (might work if RLS allows public select or admin role is faked)
      const { data: tableData, error: tableError } = await supabase
        .from('adoption_requests')
        .select('*, pets(name)')
        .order('created_at', { ascending: false });

      if (tableError) {
        throw new Error(tableError.message);
      }

      const formattedData = tableData.map((r: any) => ({
        ...r,
        // Map pets.name to expected structure if needed, or it comes as object
        pets: r.pets,
      }));
      setRequests(formattedData as AdoptionRequest[]);

    } catch (err: any) {
      console.error('Fetch error:', err);
      setError('Failed to fetch adoption requests. Database might be updating.');
    } finally {
      if (!isBackground) setLoading(false);
    }
  }, []);

  // Real-time subscription
  useEffect(() => {
    fetchRequests();

    const channel = supabase
      .channel('adoption-requests-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'adoption_requests',
        },
        (payload) => {
          console.log('Realtime update received:', payload);

          if (payload.eventType === 'INSERT') {
            // Fetch requests again to ensure we get joined pet data
            fetchRequests(true);
          } else if (payload.eventType === 'UPDATE') {
            setRequests((prev) =>
              prev.map((req) =>
                req.id === payload.new.id
                  ? { ...req, ...payload.new } // Merge new data (e.g. status) while keeping existing data (e.g. pets object)
                  : req
              )
            );
          } else if (payload.eventType === 'DELETE') {
            setRequests((prev) => prev.filter((req) => req.id !== payload.old.id));
            setSelectedIds((prev) => prev.filter((id) => id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchRequests]);

  const filteredRequests = useMemo(() => {
    return requests.filter(r =>
      (r.pets?.name.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (r.applicant_name?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );
  }, [requests, searchTerm]);

  const isAllSelected = useMemo(() =>
    filteredRequests.length > 0 && selectedIds.length === filteredRequests.length,
    [selectedIds, filteredRequests.length]
  );

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.checked = isAllSelected;
      headerCheckboxRef.current.indeterminate = selectedIds.length > 0 && !isAllSelected;
    }
  }, [selectedIds, isAllSelected]);

  const handleBulkStatusChange = async (status: 'approved' | 'declined' | 'reviewed') => {
    // Optimistic update
    const previousRequests = [...requests];
    setRequests(prev => prev.map(r => selectedIds.includes(r.id) ? { ...r, status } : r));

    try {
      const { error } = await supabase
        .from('adoption_requests')
        .update({ status })
        .in('id', selectedIds);

      if (error) throw error;

      // Success - clear selection
      setSelectedIds([]);

    } catch (err) {
      console.error('Failed to update statuses:', err);
      alert('Failed to update statuses. Reverting changes.');
      setRequests(previousRequests); // Revert on error
      fetchRequests(true); // Re-fetch to be safe
    }
  };

  const handleStatusChange = async (id: number, status: AdoptionRequest['status']) => {
    // Optimistic update
    const previousRequests = [...requests];
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));

    // Update selected request if it's open
    if (selectedRequest && selectedRequest.id === id) {
      setSelectedRequest({ ...selectedRequest, status });
    }

    try {
      const { error } = await supabase
        .from('adoption_requests')
        .update({ status })
        .eq('id', id);

      if (error) throw error;

    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update status. Reverting changes.');
      setRequests(previousRequests);
      if (selectedRequest && selectedRequest.id === id) {
        const original = previousRequests.find(r => r.id === id);
        if (original) setSelectedRequest(original);
      }
      fetchRequests(true);
    }
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(filteredRequests.map(r => r.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const renderContent = () => {
    if (loading && requests.length === 0) {
      return <div className="text-center p-8"><LoaderCircle className="w-8 h-8 animate-spin text-indigo-500 mx-auto" /></div>
    }
    if (error && requests.length === 0) {
      return (
        <div className="text-center p-8 text-red-500">
          <p>{error}</p>
          <button onClick={() => fetchRequests()} className="mt-2 text-indigo-500 hover:underline flex items-center gap-1 justify-center mx-auto">
            <RefreshCw size={14} /> Retry
          </button>
        </div>
      );
    }
    if (filteredRequests.length === 0) {
      return <div className="text-center p-8 text-slate-500">No requests found.</div>
    }

    return (
      <>
        {/* Mobile View */}
        <div className="md:hidden space-y-3">
          {filteredRequests.map((request) => (
            <AdoptionRequestCard
              key={request.id}
              request={request}
              isSelected={selectedIds.includes(request.id)}
              onSelect={() => handleSelectOne(request.id)}
              onView={(req) => setSelectedRequest(req)}
            />
          ))}
        </div>

        {/* Desktop View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-700/50">
              <tr>
                <th scope="col" className="px-4 py-3 w-12 text-center">
                  <Checkbox ref={headerCheckboxRef} onChange={handleSelectAll} />
                </th>
                <th scope="col" className="px-6 py-3">Pet Name</th>
                <th scope="col" className="px-6 py-3">Applicant Name</th>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id} className={`border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 ${selectedIds.includes(request.id) ? 'bg-slate-50 dark:bg-slate-700/50' : ''}`}>
                  <td className="px-4 py-4 text-center">
                    <Checkbox checked={selectedIds.includes(request.id)} onChange={() => handleSelectOne(request.id)} />
                  </td>
                  <td className="px-6 py-4 font-medium">{request.pets?.name || 'Unknown Pet'}</td>
                  <td className="px-6 py-4">{request.applicant_name}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{new Date(request.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(request.status)}`}>{request.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => setSelectedRequest(request)} className="text-indigo-500 hover:underline text-xs font-semibold flex items-center gap-1 justify-end ml-auto">
                      <Eye size={14} /> View Application
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Adoption Requests</h1>
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full max-w-xs bg-slate-100 dark:bg-slate-700 border-transparent rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            onClick={() => fetchRequests()}
            className="p-2 text-slate-500 hover:text-indigo-600 transition-colors"
            title="Refresh"
          >
            <RefreshCw size={18} />
          </button>
        </div>

        {selectedIds.length > 0 && (
          <div className="bg-slate-100 dark:bg-slate-700/50 p-3 rounded-lg mb-4 flex items-center justify-between">
            <span className="text-sm font-medium">{selectedIds.length} item(s) selected</span>
            <div className="flex gap-2">
              <button onClick={() => handleBulkStatusChange('approved')} className="px-3 py-1.5 text-xs font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors flex items-center gap-1.5"><Check size={14} /> Approve</button>
              <button onClick={() => handleBulkStatusChange('declined')} className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors flex items-center gap-1.5"><X size={14} /> Decline</button>
              <button onClick={() => handleBulkStatusChange('reviewed')} className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1.5"><Eye size={14} /> Mark as Reviewed</button>
            </div>
          </div>
        )}

        {renderContent()}

      </div>
      {selectedRequest && (
        <AdoptionRequestDetailModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onStatusUpdate={handleStatusChange}
        />
      )}
    </div>
  );
};

export default AdoptionRequestsTable;