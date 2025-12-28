import React from 'react';
import { AdoptionRequest } from '../../types';
import { X, Mail, Phone, Calendar, User, MessageSquare, Info } from 'lucide-react';

interface AdoptionRequestDetailModalProps {
    request: AdoptionRequest;
    onClose: () => void;
}

const AdoptionRequestDetailModal: React.FC<AdoptionRequestDetailModalProps> = ({ request, onClose }) => {


    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
            <div className="bg-white dark:bg-[#161B22] rounded-2xl border border-slate-200 dark:border-white/10 w-full max-w-2xl relative shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="p-6 border-b border-slate-200 dark:border-white/10 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Adoption Application</h2>
                        <p className="text-indigo-500 font-medium">Pet: {request.pets?.name || 'Unknown'}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors text-slate-500 dark:text-gray-400">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 space-y-8">
                    {/* Applicant Info Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-slate-400 border-b border-slate-100 dark:border-white/5 pb-2 uppercase tracking-wider">Applicant Info</h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                    <User size={18} className="text-indigo-500" />
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase">Full Name</p>
                                        <p className="font-medium">{request.applicant_name}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                    <Mail size={18} className="text-indigo-500" />
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase">Email Address</p>
                                        <p className="font-medium">{request.applicant_email}</p>
                                    </div>
                                </div>
                                {request.applicant_phone && (
                                    <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                        <Phone size={18} className="text-indigo-500" />
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase">Phone Number</p>
                                            <p className="font-medium">{request.applicant_phone}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-slate-400 border-b border-slate-100 dark:border-white/5 pb-2 uppercase tracking-wider">Submission Stats</h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                    <Calendar size={18} className="text-indigo-500" />
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase">Date Submitted</p>
                                        <p className="font-medium">{new Date(request.created_at).toLocaleString()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                    <Info size={18} className="text-indigo-500" />
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase">Request ID</p>
                                        <p className="font-medium">#{request.id}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Message Section */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-slate-400 border-b border-slate-100 dark:border-white/5 pb-2 uppercase tracking-wider flex items-center gap-2">
                            <MessageSquare size={16} /> Application Message
                        </h3>
                        <div className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl border border-slate-100 dark:border-white/10 italic text-slate-600 dark:text-gray-300 leading-relaxed">
                            "{request.applicant_message}"
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-white/10 flex justify-end">
                    <button onClick={onClose} className="px-6 py-2 bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-700 dark:text-white rounded-lg font-semibold transition-colors">
                        Close View
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdoptionRequestDetailModal;
