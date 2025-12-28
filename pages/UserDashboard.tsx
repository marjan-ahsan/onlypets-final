import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { PawPrint, LogOut, CheckCircle, Clock, XCircle, Eye } from 'lucide-react';

interface ListerPet {
    id: number;
    name: string;
    species: string;
    breed: string;
    age: number;
    status: string;
    created_at: string;
    photos: string[];
}

interface ListerData {
    id: number;
    email: string;
    name: string | null;
    phone: string | null;
    facebook: string | null;
    instagram: string | null;
}

const UserDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [listerData, setListerData] = useState<ListerData | null>(null);
    const [pets, setPets] = useState<ListerPet[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const listerDataStr = localStorage.getItem('listerData');
        if (!listerDataStr) {
            navigate('/list-pet');
            return;
        }

        const data = JSON.parse(listerDataStr);
        setListerData(data);
        loadPets(data.id);
    }, [navigate]);

    const loadPets = async (listerId: number) => {
        setLoading(true);
        try {
            const { data, error } = await supabase.rpc('get_lister_pets', { p_lister_id: listerId });

            if (error) {
                console.error('Error loading pets:', error);
            } else {
                setPets(data || []);
            }
        } catch (err) {
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('listerData');
        navigate('/list-pet');
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved':
                return <CheckCircle className="w-5 h-5 text-green-400" />;
            case 'pending_approval':
                return <Clock className="w-5 h-5 text-yellow-400" />;
            case 'rejected':
                return <XCircle className="w-5 h-5 text-red-400" />;
            default:
                return <Clock className="w-5 h-5 text-gray-400" />;
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'approved':
                return 'Approved';
            case 'pending_approval':
                return 'Pending Review';
            case 'rejected':
                return 'Rejected';
            default:
                return status;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved':
                return 'text-green-400 bg-green-400/10 border-green-400/20';
            case 'pending_approval':
                return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
            case 'rejected':
                return 'text-red-400 bg-red-400/10 border-red-400/20';
            default:
                return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="pt-24 md:pt-32 pb-12 min-h-screen">
            <AnimatedWrapper className="container mx-auto px-4 sm:px-6 max-w-6xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">My Dashboard</h1>
                        <p className="text-gray-400">Welcome back, {listerData?.name || listerData?.email}!</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors duration-300"
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="brand-card p-6 rounded-xl border border-white/10">
                        <div className="text-3xl font-bold text-white mb-1">{pets.length}</div>
                        <div className="text-gray-400 text-sm">Total Listings</div>
                    </div>
                    <div className="brand-card p-6 rounded-xl border border-white/10">
                        <div className="text-3xl font-bold text-green-400 mb-1">
                            {pets.filter(p => p.status === 'approved').length}
                        </div>
                        <div className="text-gray-400 text-sm">Approved</div>
                    </div>
                    <div className="brand-card p-6 rounded-xl border border-white/10">
                        <div className="text-3xl font-bold text-yellow-400 mb-1">
                            {pets.filter(p => p.status === 'pending_approval').length}
                        </div>
                        <div className="text-gray-400 text-sm">Pending Review</div>
                    </div>
                </div>

                {/* Pet Listings */}
                <div className="brand-card p-6 rounded-xl border border-white/10">
                    <h2 className="text-2xl font-bold text-white mb-6">Your Pet Listings</h2>

                    {pets.length === 0 ? (
                        <div className="text-center py-12">
                            <PawPrint className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                            <p className="text-gray-400 mb-6">You haven't listed any pets yet.</p>
                            <button
                                onClick={() => navigate('/list-pet')}
                                className="px-6 py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300"
                            >
                                List Your First Pet
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {pets.map((pet) => (
                                <div
                                    key={pet.id}
                                    className="bg-[#0D1117] border border-white/10 rounded-lg p-4 sm:p-6 hover:border-white/20 transition-colors duration-300"
                                >
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        {/* Pet Image */}
                                        <div className="w-full sm:w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                                            <img
                                                src={pet.photos[0] || 'https://picsum.photos/seed/default/400/400'}
                                                alt={pet.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        {/* Pet Info */}
                                        <div className="flex-grow">
                                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                                                <div>
                                                    <h3 className="text-xl font-bold text-white">{pet.name}</h3>
                                                    <p className="text-gray-400 text-sm">
                                                        {pet.species} • {pet.breed} • {pet.age} {pet.age === 1 ? 'year' : 'years'} old
                                                    </p>
                                                </div>
                                                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm ${getStatusColor(pet.status)}`}>
                                                    {getStatusIcon(pet.status)}
                                                    <span className="font-medium">{getStatusText(pet.status)}</span>
                                                </div>
                                            </div>

                                            <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
                                                <p className="text-gray-500 text-sm">
                                                    Listed on {new Date(pet.created_at).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </p>

                                                {pet.status === 'approved' && (
                                                    <button
                                                        onClick={() => navigate(`/adopt/${pet.id}`)}
                                                        className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors duration-300 text-sm"
                                                    >
                                                        <Eye size={16} />
                                                        View Listing
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Add New Pet Button */}
                {pets.length > 0 && (
                    <div className="mt-8 text-center">
                        <button
                            onClick={() => navigate('/list-pet')}
                            className="px-8 py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300"
                        >
                            <PawPrint className="inline-block mr-2" size={20} />
                            List Another Pet
                        </button>
                    </div>
                )}
            </AnimatedWrapper>
        </div>
    );
};

export default UserDashboard;
