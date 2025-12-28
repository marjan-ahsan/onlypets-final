import React, { useState, useMemo, useEffect } from 'react';
import { Pet } from '../types';
import { supabase } from '../lib/supabaseClient';
import PetCard from '../components/PetCard';
import PetDetailModal from '../components/PetDetailModal';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { Search, Star, MapPin, LoaderCircle } from 'lucide-react';

const AdoptPage: React.FC = () => {
  const [allPets, setAllPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState('All');
  const [sizeFilter, setSizeFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [withKidsFilter, setWithKidsFilter] = useState(false);
  const [withPetsFilter, setWithPetsFilter] = useState(false);

  // Load guest likes from localStorage on mount
  useEffect(() => {
    const savedLikes = localStorage.getItem('onlypets_guest_likes');
    if (savedLikes) {
      try {
        const likes = JSON.parse(savedLikes);
        setFavorites(likes);
      } catch (e) {
        console.error('Error loading favorites:', e);
      }
    }
  }, []);

  useEffect(() => {
    const fetchPets = async () => {
      setLoading(true);
      setError(null);
      // RLS policy ensures only 'available' pets are returned initially.
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching pets:', error);
        setError('Could not fetch pets. Please try again later.');
      } else {
        setAllPets(data as Pet[]);
      }
      setLoading(false);
    };

    fetchPets();

    // Set up real-time subscription to listen for database changes
    const channel = supabase
      .channel('public:pets')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'pets' },
        (payload) => {
          setAllPets(currentPets => {
            const newRecord = payload.new as Pet;
            const oldRecord = payload.old as Partial<Pet>;
            const eventType = payload.eventType;
            const recordId = newRecord?.id || oldRecord?.id;

            if (!recordId) {
              return currentPets;
            }

            const existingPetIndex = currentPets.findIndex(p => p.id === recordId);
            const petExistsInState = existingPetIndex !== -1;

            // Case 1: A pet is being deleted or is no longer available (e.g., adopted)
            if (eventType === 'DELETE' || (eventType === 'UPDATE' && newRecord.status !== 'available')) {
              if (petExistsInState) {
                // Remove the pet from the list
                return currentPets.filter(p => p.id !== recordId);
              }
              return currentPets; // No change needed
            }

            // Case 2: A pet is being inserted or updated and is available for adoption
            if ((eventType === 'INSERT' || eventType === 'UPDATE') && newRecord.status === 'available') {
              if (petExistsInState) {
                // It's an update to a pet that's already in our list. Merge the changes.
                const updatedPets = [...currentPets];
                updatedPets[existingPetIndex] = { ...updatedPets[existingPetIndex], ...newRecord };
                return updatedPets;
              } else {
                // It's a new pet for us (e.g., just approved). Add it to the top.
                return [newRecord, ...currentPets];
              }
            }

            // If none of the above, no change is needed for the public-facing adopt page
            return currentPets;
          });
        }
      )
      .subscribe();

    // Cleanup subscription on component unmount
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const toggleFavorite = (petId: number) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(petId)
        ? prev.filter(id => id !== petId)
        : [...prev, petId];

      // Save to localStorage for guests
      localStorage.setItem('onlypets_guest_likes', JSON.stringify(newFavorites));

      return newFavorites;
    });
  };

  const filteredPets = useMemo(() => {
    const petsToProcess = allPets
      .filter(pet => !showFavorites || favorites.includes(pet.id))
      .filter(pet => speciesFilter === 'All' || pet.species === speciesFilter)
      .filter(pet => sizeFilter === 'All' || pet.size === sizeFilter)
      .filter(pet => genderFilter === 'All' || pet.gender === genderFilter)
      .filter(pet =>
        pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(pet => pet.location.toLowerCase().includes(locationFilter.toLowerCase()))
      .filter(pet => !withKidsFilter || pet.compatibility.kids)
      .filter(pet => !withPetsFilter || pet.compatibility.other_pets);

    const sortedPets = [...petsToProcess];

    if (sortBy === 'age-asc') {
      sortedPets.sort((a, b) => a.age - b.age);
    } else if (sortBy === 'age-desc') {
      sortedPets.sort((a, b) => b.age - a.age);
    }

    return sortedPets;
  }, [allPets, showFavorites, favorites, speciesFilter, sizeFilter, genderFilter, searchTerm, locationFilter, withKidsFilter, withPetsFilter, sortBy]);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="text-center py-20 flex flex-col items-center justify-center">
          <LoaderCircle className="w-12 h-12 animate-spin text-blue-500" />
          <p className="text-gray-400 mt-4">Fetching furry friends...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-32 flex flex-col items-center justify-center min-h-[400px]">
          <div className="bg-red-500/10 p-6 rounded-full mb-6">
            <Search className="w-12 h-12 text-red-400" />
          </div>
          <h3 className="text-3xl font-bold text-white">Something went wrong</h3>
          <p className="text-red-400 mt-4 text-lg max-w-md mx-auto">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
          >
            Try Again Now
          </button>
        </div>
      );
    }

    if (filteredPets.length > 0) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredPets.map(pet => (
            <PetCard
              key={pet.id}
              pet={pet}
              isFavorited={favorites.includes(pet.id)}
              onFavoriteToggle={() => toggleFavorite(pet.id)}
              onViewDetails={() => setSelectedPet(pet)}
            />
          ))}
        </div>
      );
    }

    return (
      <div className="text-center py-20">
        <h3 className="text-2xl font-bold text-white">No Pets Found</h3>
        <p className="text-gray-400 mt-2">Try adjusting your filters or check back later!</p>
      </div>
    );
  };

  return (
    <div className="pt-36 md:pt-40">
      <AnimatedWrapper className="container mx-auto px-6">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-white">Find Your New Best Friend</h1>
          <p className="mt-3 md:mt-4 max-w-2xl mx-auto text-sm md:text-base text-gray-400">Browse our available pets and find the perfect companion to bring into your home.</p>
        </div>

        <div className="relative mb-12">
          <div className="brand-card border border-white/10 rounded-xl p-3 md:p-6 sticky top-[90px] z-40 bg-[#161B22]/95 backdrop-blur-xl shadow-2xl max-w-7xl mx-auto">
            {/* Search Bar with Filter Toggle */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by name or breed..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#0D1117] border border-white/20 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-white placeholder:text-gray-500"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2.5 text-sm text-blue-400 hover:text-blue-300 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg transition-all duration-200 flex items-center gap-2 whitespace-nowrap"
              >
                {showFilters ? 'Hide Filters' : 'Show Filters'}
                <span className="transform transition-transform duration-200" style={{ transform: showFilters ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
              </button>
            </div>

            {/* Collapsible Filter Section */}
            {showFilters && (
              <div className="mt-4 space-y-4 animate-fadeIn">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="text"
                      placeholder="City, State..."
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      className="w-full bg-[#0D1117] border border-white/20 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                    />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <select value={speciesFilter} onChange={e => setSpeciesFilter(e.target.value)} className="bg-[#0D1117] border border-white/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] appearance-none">
                      <option value="All">All Species</option>
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Rabbit">Rabbit</option>
                      <option value="Bird">Bird</option>
                      <option value="Hamster">Hamster</option>
                      <option value="Guinea Pig">Guinea Pig</option>
                      <option value="Fish">Fish</option>
                      <option value="Turtle">Turtle</option>
                      <option value="Ferret">Ferret</option>
                      <option value="Parrot">Parrot</option>
                    </select>
                    <select value={sizeFilter} onChange={e => setSizeFilter(e.target.value)} className="bg-[#0D1117] border border-white/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] appearance-none">
                      <option value="All">All Sizes</option><option value="Small">Small</option><option value="Medium">Medium</option><option value="Large">Large</option>
                    </select>
                    <select value={genderFilter} onChange={e => setGenderFilter(e.target.value)} className="bg-[#0D1117] border border-white/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] appearance-none">
                      <option value="All">All Genders</option><option value="Male">Male</option><option value="Female">Female</option>
                    </select>
                    <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-[#0D1117] border border-white/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] appearance-none">
                      <option value="default">Sort by Age</option>
                      <option value="age-asc">Youngest First</option>
                      <option value="age-desc">Oldest First</option>
                    </select>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button onClick={() => setShowFavorites(!showFavorites)} className={`flex items-center gap-2 text-sm transition-colors duration-200 ${showFavorites ? 'text-yellow-400' : 'text-gray-400 hover:text-white'}`}>
                    <Star size={16} className={`transition-all ${showFavorites ? 'fill-current' : ''}`} /> My Favorites
                  </button>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-400 hover:text-white transition-colors">
                    <input type="checkbox" checked={withKidsFilter} onChange={e => setWithKidsFilter(e.target.checked)} className="w-4 h-4 rounded bg-slate-700 border-slate-600 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-800" />
                    Good with kids
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-400 hover:text-white transition-colors">
                    <input type="checkbox" checked={withPetsFilter} onChange={e => setWithPetsFilter(e.target.checked)} className="w-4 h-4 rounded bg-slate-700 border-slate-600 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-800" />
                    Good with other pets
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {renderContent()}

        {selectedPet && <PetDetailModal pet={selectedPet} onClose={() => setSelectedPet(null)} />}
      </AnimatedWrapper>
    </div>
  );
};

export default AdoptPage;