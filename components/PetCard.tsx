import React, { useState, useEffect, useRef } from 'react';
import { Pet } from '../types';
import { MapPin, Heart, Share2 } from 'lucide-react';

interface PetCardProps {
  pet: Pet;
  isFavorited: boolean;
  onFavoriteToggle: () => void;
  onViewDetails: () => void;
}

const PetCard: React.FC<PetCardProps> = ({ pet, isFavorited, onFavoriteToggle, onViewDetails }) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const prevIsFavoritedRef = useRef(isFavorited);

  useEffect(() => {
    // Animate only when favorited, not when un-favorited
    if (prevIsFavoritedRef.current !== isFavorited && isFavorited) {
      setShouldAnimate(true);
      const timer = setTimeout(() => {
        setShouldAnimate(false);
      }, 400); // Animation duration in ms, should match CSS
      return () => clearTimeout(timer);
    }
    prevIsFavoritedRef.current = isFavorited;
  }, [isFavorited]);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavoriteToggle();
  };
  
  const handleShareClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#/adopt/${pet.id}`;
    const shareData = {
      title: `Meet ${pet.name}!`,
      text: `Check out ${pet.name} on OnlyPets, a loving ${pet.breed} looking for a new home.`,
      url: url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(url).then(() => {
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
      });
    }
  };

  return (
    <div 
      className="brand-card rounded-xl overflow-hidden border border-white/10 group cursor-pointer transition-all duration-300 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/50"
      onClick={onViewDetails}
    >
      <div className="relative">
        <img src={pet.photos[0]} alt={pet.name} className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute top-3 right-3 flex gap-2">
          <button 
            onClick={handleShareClick}
            className="p-2 rounded-full bg-black/50 backdrop-blur-sm transition-all duration-300 hover:bg-blue-500/80 min-w-[36px] min-h-[36px] flex justify-center items-center"
            aria-label="Share pet profile"
          >
            {linkCopied ? (
              <span className="text-xs px-1 text-white">Copied!</span>
            ) : (
              <Share2 size={20} className="text-white" />
            )}
          </button>
          <button 
            onClick={handleFavoriteClick}
            className="p-2 rounded-full bg-black/50 backdrop-blur-sm transition-colors duration-300 hover:bg-red-500/80"
            aria-label="Favorite this pet"
          >
            <Heart size={20} className={`transition-all ${isFavorited ? 'text-red-500 fill-current' : 'text-white'} ${shouldAnimate ? 'animate-heart-pulse' : ''}`} />
          </button>
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">{pet.name}</h3>
          <div className={`text-xs font-semibold px-2 py-1 rounded-full ${pet.gender === 'Male' ? 'bg-blue-500/20 text-blue-300' : 'bg-pink-500/20 text-pink-300'}`}>
            {pet.gender}
          </div>
        </div>
        <p className="text-sm text-gray-400 mt-1">{pet.breed}</p>
        <div className="flex items-center text-sm text-gray-500 mt-3">
          <MapPin size={14} className="mr-1.5" />
          <span>{pet.location}</span>
        </div>
        <div className="mt-4 flex gap-2 flex-wrap">
            {pet.personality_tags.slice(0, 3).map(tag => (
                <span key={tag} className="text-xs bg-white/10 px-2 py-1 rounded-full">{tag}</span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default PetCard;