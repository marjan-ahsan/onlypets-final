import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Pet } from '../types';
import { supabase } from '../lib/supabaseClient';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { ArrowLeft, LoaderCircle, MapPin, Check, X, Mail, Phone, Facebook, Instagram, HeartHandshake, Share2 } from 'lucide-react';

const PetDetailsPage: React.FC = () => {
    const { petId } = useParams();
    const [pet, setPet] = useState<Pet | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const speciesIcon = {
        Dog: <div className="p-2 bg-blue-500/10 rounded-lg"><span className="text-xl">🐕</span></div>,
        Cat: <div className="p-2 bg-blue-500/10 rounded-lg"><span className="text-xl">🐈</span></div>,
        Rabbit: <div className="p-2 bg-blue-500/10 rounded-lg"><span className="text-xl">🐇</span></div>,
        Bird: <div className="p-2 bg-blue-500/10 rounded-lg"><span className="text-xl">🐦</span></div>,
    };

    useEffect(() => {
        const fetchPet = async () => {
            if (!petId) {
                setError('No pet ID provided.');
                setLoading(false);
                return;
            }

            setLoading(true);
            const { data, error } = await supabase
                .from('pets')
                .select('*')
                .eq('id', petId)
                .single();

            if (error) {
                console.error('Error fetching pet:', error);
                setError('Could not find the pet you are looking for.');
            } else {
                setPet(data as Pet);
            }
            setLoading(false);
        };

        fetchPet();
    }, [petId]);

    const handleShare = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            alert('Link copied to clipboard!');
        });
    };

    if (loading) {
        return (
            <div className="pt-48 text-center flex flex-col items-center justify-center min-h-[60vh]">
                <LoaderCircle className="w-12 h-12 animate-spin text-blue-500" />
                <p className="text-gray-400 mt-4">Loading pet details...</p>
            </div>
        );
    }

    if (error || !pet) {
        return (
            <div className="pt-32 text-center min-h-[60vh] flex flex-col items-center justify-center">
                <h1 className="text-3xl font-bold text-white">{error || 'Pet not found!'}</h1>
                <Link to="/adopt" className="mt-6 px-6 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors inline-block text-white">
                    Back to all pets
                </Link>
            </div>
        );
    }

    const hasContactInfo = pet.submitted_by_email || pet.contact_phone || pet.contact_facebook || pet.contact_instagram;

    return (
        <div className="pt-32 pb-20">
            <AnimatedWrapper className="container mx-auto px-6 max-w-5xl">
                <Link to="/adopt" className="flex items-center gap-2 text-blue-400 hover:underline mb-8 w-fit group">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Adoption List
                </Link>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Left Column: Photos */}
                    <div className="space-y-4">
                        <div className="aspect-square w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group">
                            <img src={pet.photos[0]} alt={pet.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white text-sm font-medium flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${pet.status === 'available' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                {pet.status === 'available' ? 'Available for Adoption' : 'Adopted'}
                            </div>
                        </div>
                        {pet.photos.length > 1 && (
                            <div className="grid grid-cols-4 gap-4">
                                {pet.photos.map((photo, index) => (
                                    <div key={index} className={`aspect-square rounded-xl overflow-hidden border ${index === 0 ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-white/10'} cursor-pointer hover:opacity-80 transition-opacity`}>
                                        <img src={photo} alt={`${pet.name} ${index + 1}`} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Details */}
                    <div className="space-y-8">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-5xl font-bold text-white mb-2">{pet.name}</h1>
                                <div className="flex items-center gap-2 text-gray-400 text-lg">
                                    <MapPin size={20} className="text-blue-500" />
                                    {pet.location}
                                </div>
                            </div>
                            <button onClick={handleShare} className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors" aria-label="Share">
                                <Share2 size={24} />
                            </button>
                        </div>

                        {/* Quick Stats Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#161B22] p-4 rounded-xl border border-white/10">
                                <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Gender</span>
                                <span className={`text-lg font-semibold ${pet.gender === 'Male' ? 'text-blue-400' : 'text-pink-400'}`}>{pet.gender}</span>
                            </div>
                            <div className="bg-[#161B22] p-4 rounded-xl border border-white/10">
                                <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Age</span>
                                <span className="text-lg font-semibold text-white">{pet.age} years</span>
                            </div>
                            <div className="bg-[#161B22] p-4 rounded-xl border border-white/10">
                                <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Size</span>
                                <span className="text-lg font-semibold text-white">{pet.size}</span>
                            </div>
                            <div className="bg-[#161B22] p-4 rounded-xl border border-white/10">
                                <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Breed</span>
                                <span className="text-lg font-semibold text-white truncate" title={pet.breed}>{pet.breed}</span>
                            </div>
                        </div>

                        <div className="prose prose-invert max-w-none">
                            <h3 className="text-2xl font-semibold text-white mb-4">About {pet.name}</h3>
                            <p className="text-gray-300 leading-relaxed text-lg">{pet.description}</p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white mb-3 uppercase tracking-wider text-sm">Personality</h3>
                            <div className="flex flex-wrap gap-2">
                                {pet.personality_tags.map(tag => (
                                    <span key={tag} className="px-4 py-2 bg-blue-500/10 text-blue-300 rounded-full text-sm font-medium border border-blue-500/20">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 p-6 bg-[#161B22] rounded-2xl border border-white/10">
                            <div>
                                <h3 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">Medical History</h3>
                                <ul className="space-y-3">
                                    {pet.health_status.map(status => (
                                        <li key={status} className="flex items-center gap-3 text-gray-300">
                                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                                                <Check size={14} className="text-green-400" />
                                            </div>
                                            {status}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">Compatibility</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-3 text-gray-300">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${pet.compatibility.kids ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                                            {pet.compatibility.kids ? <Check size={14} className="text-green-400" /> : <X size={14} className="text-red-400" />}
                                        </div>
                                        Kids
                                    </li>
                                    <li className="flex items-center gap-3 text-gray-300">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${pet.compatibility.other_pets ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                                            {pet.compatibility.other_pets ? <Check size={14} className="text-green-400" /> : <X size={14} className="text-red-400" />}
                                        </div>
                                        Other Pets
                                    </li>
                                    <li className="flex items-center gap-3 text-gray-300">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${pet.compatibility.needs_yard ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                                            {pet.compatibility.needs_yard ? <Check size={14} className="text-green-400" /> : <X size={14} className="text-red-400" />}
                                        </div>
                                        Needs Yard
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {hasContactInfo && (
                            <div className="space-y-4">
                                <h3 className="font-semibold text-white uppercase tracking-wider text-sm">Contact Owner Directly</h3>
                                <div className="flex flex-wrap gap-4">
                                    {pet.submitted_by_email && (
                                        <a href={`mailto:${pet.submitted_by_email}`} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors border border-white/5">
                                            <Mail size={18} /> Email
                                        </a>
                                    )}
                                    {pet.contact_phone && (
                                        <a href={`tel:${pet.contact_phone}`} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors border border-white/5">
                                            <Phone size={18} /> Call
                                        </a>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="pt-6 border-t border-white/10">
                            <Link
                                to={`/adopt/${pet.id}/apply`}
                                className="w-full md:w-auto flex items-center justify-center gap-3 py-4 px-8 text-lg font-bold text-white brand-gradient-bg rounded-xl hover:shadow-glow hover:scale-[1.02] transform transition-all duration-300"
                            >
                                <HeartHandshake size={24} />
                                Apply to Adopt {pet.name}
                            </Link>
                            <p className="text-center md:text-left mt-4 text-sm text-gray-500">
                                Ready to welcome {pet.name} home? Fill out the adoption application to get started.
                            </p>
                        </div>
                    </div>
                </div>
            </AnimatedWrapper>
        </div>
    );
};

export default PetDetailsPage;
