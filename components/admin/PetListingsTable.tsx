import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Pet } from '../../types';
import { supabase } from '../../lib/supabaseClient';
import { Search, Check, X, LoaderCircle, Eye } from 'lucide-react';
import PetDetailModal from '../PetDetailModal';

// FIX: Wrap Checkbox component in React.forwardRef to allow passing a ref to the underlying input element.
const Checkbox = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>((props, ref) => (
  <input
    type="checkbox"
    ref={ref}
    className="w-4 h-4 rounded bg-slate-200 dark:bg-slate-600 border-slate-300 dark:border-slate-500 text-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 focus:ring-offset-white dark:focus:ring-offset-slate-800"
    {...props}
  />
));

const getStatusBadge = (status: Pet['status']) => {
  switch (status) {
    case 'available': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
    case 'pending_approval': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
    case 'declined': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
    case 'adopted': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300';
    case 'pending_adoption': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
  }
};

const PetListingCard: React.FC<{
  listing: Pet;
  isSelected: boolean;
  onSelect: () => void;
  onStatusChange: (id: number, status: 'available' | 'declined') => void;
  onViewDetails: (pet: Pet) => void;
}> = ({ listing, isSelected, onSelect, onStatusChange, onViewDetails }) => {
  return (
    <div className={`p-4 rounded-lg border ${isSelected ? 'bg-slate-200 dark:bg-slate-700/80 border-indigo-500' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'}`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Checkbox checked={isSelected} onChange={onSelect} />
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-200">{listing.name}</p>
              <p className="text-xs text-slate-500">{listing.species}</p>
            </div>
          </div>
          <div className="mt-3 text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <p><span className="font-medium">Submitter:</span> {listing.submitted_by_email}</p>
            <p><span className="font-medium">Date:</span> {new Date(listing.created_at).toLocaleDateString()}</p>
          </div>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(listing.status)}`}>
          {listing.status.replace(/_/g, ' ')}
        </span>
      </div>
      <div className="flex gap-2 justify-end mt-4">
        <button onClick={() => onViewDetails(listing)} className="px-3 py-2 text-xs font-semibold text-indigo-500 bg-indigo-500/10 rounded-md hover:bg-indigo-500/20 transition-colors flex items-center justify-center gap-1.5 flex-1">
          <Eye size={14} /> Details
        </button>
        {listing.status === 'pending_approval' && (
          <>
            <button onClick={() => onStatusChange(listing.id, 'available')} className="flex-1 px-3 py-2 text-xs font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5">
              <Check size={14} /> Approve
            </button>
            <button onClick={() => onStatusChange(listing.id, 'declined')} className="flex-1 px-3 py-2 text-xs font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors flex items-center justify-center gap-1.5">
              <X size={14} /> Decline
            </button>
          </>
        )}
      </div>
    </div>
  );
};


const PetListingsTable: React.FC = () => {
  const [listings, setListings] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const headerCheckboxRef = useRef<HTMLInputElement>(null);

  const fetchListings = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase.rpc('get_all_pets');

    if (error) {
      setError('Failed to fetch pet listings.');
      console.error(error);
    } else {
      setListings(data as Pet[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const filteredListings = useMemo(() => {
    return listings.filter(l =>
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.submitted_by_email && l.submitted_by_email.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [listings, searchTerm]);

  const isAllSelected = useMemo(() =>
    filteredListings.length > 0 && selectedIds.length === filteredListings.length,
    [selectedIds, filteredListings.length]
  );

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.checked = isAllSelected;
      headerCheckboxRef.current.indeterminate = selectedIds.length > 0 && !isAllSelected;
    }
  }, [selectedIds, isAllSelected]);

  const handleStatusChange = async (ids: number[], status: 'available' | 'declined') => {
    console.log('Updating status for IDs:', ids, 'to', status);

    // Store the original state in case we need to revert
    const originalListings = [...listings];

    // Optimistically update the UI for an instant response
    const updatedListings = listings.map(listing =>
      ids.includes(listing.id) ? { ...listing, status } : listing
    );
    setListings(updatedListings);
    setSelectedIds([]);

    // Call the secure database function
    const { error } = await supabase
      .rpc('update_pet_status', {
        p_ids: ids,
        p_status: status
      });

    if (error) {
      console.error('RPC Error:', error);
      alert(`Failed to update status: ${error.message}`);
      // Revert to the original state if the API call fails
      setListings(originalListings);
    } else {
      console.log('Status updated successfully in DB');
    }
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(filteredListings.map(l => l.id));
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
    if (loading) {
      return <div className="text-center p-8"><LoaderCircle className="w-8 h-8 animate-spin text-indigo-500 mx-auto" /></div>
    }
    if (error) {
      return <div className="text-center p-8 text-red-500">{error}</div>
    }
    if (filteredListings.length === 0) {
      return <div className="text-center p-8 text-slate-500">No listings found.</div>
    }

    return (
      <>
        {/* Mobile View */}
        <div className="md:hidden space-y-3">
          {filteredListings.map((listing) => (
            <PetListingCard
              key={listing.id}
              listing={listing}
              isSelected={selectedIds.includes(listing.id)}
              onSelect={() => handleSelectOne(listing.id)}
              onStatusChange={(id, status) => handleStatusChange([id], status)}
              onViewDetails={(pet) => setSelectedPet(pet)}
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
                <th scope="col" className="px-6 py-3">Name</th>
                <th scope="col" className="px-6 py-3">Species</th>
                <th scope="col" className="px-6 py-3">Submitter</th>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredListings.map((listing) => (
                <tr key={listing.id} className={`border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 ${selectedIds.includes(listing.id) ? 'bg-slate-50 dark:bg-slate-700/50' : ''}`}>
                  <td className="px-4 py-4 text-center">
                    <Checkbox checked={selectedIds.includes(listing.id)} onChange={() => handleSelectOne(listing.id)} />
                  </td>
                  <td className="px-6 py-4 font-medium">{listing.name}</td>
                  <td className="px-6 py-4">{listing.species}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{listing.submitted_by_email}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{new Date(listing.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(listing.status)}`}>{listing.status.replace(/_/g, ' ')}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => setSelectedPet(listing)} className="p-2 rounded-md bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-500/20" title="View Details"><Eye size={16} /></button>
                      {listing.status === 'pending_approval' && (
                        <>
                          <button onClick={() => handleStatusChange([listing.id], 'available')} className="p-2 rounded-md bg-green-100 dark:bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-500/20" title="Approve"><Check size={16} /></button>
                          <button onClick={() => handleStatusChange([listing.id], 'declined')} className="p-2 rounded-md bg-red-100 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-500/20" title="Decline"><X size={16} /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Pet Listings</h1>
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search listings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full max-w-xs bg-slate-100 dark:bg-slate-700 border-transparent rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {selectedIds.length > 0 && (
          <div className="bg-slate-100 dark:bg-slate-700/50 p-3 rounded-lg mb-4 flex items-center justify-between">
            <span className="text-sm font-medium">{selectedIds.length} item(s) selected</span>
            <div className="flex gap-2">
              <button onClick={() => handleStatusChange(selectedIds, 'available')} className="px-3 py-1.5 text-xs font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors flex items-center gap-1.5"><Check size={14} /> Approve Selected</button>
              <button onClick={() => handleStatusChange(selectedIds, 'declined')} className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors flex items-center gap-1.5"><X size={14} /> Decline Selected</button>
            </div>
          </div>
        )}

        {renderContent()}
      </div>
      {selectedPet && <PetDetailModal pet={selectedPet} onClose={() => setSelectedPet(null)} />}
    </div>
  );
};

export default PetListingsTable;