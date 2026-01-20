import React from 'react';
import { Pet } from '../types';
import { X, MapPin, Check, Dog, Cat, Rabbit, Bird, HeartHandshake, Mail, Phone, Facebook, Instagram, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PetDetailModalProps {
  pet: Pet;
  onClose: () => void;
}

const PetDetailModal: React.FC<PetDetailModalProps> = ({ pet, onClose }) => {

  const speciesIcon = {
    Dog: <Dog className="w-5 h-5" />,
    Cat: <Cat className="w-5 h-5" />,
    Rabbit: <Rabbit className="w-5 h-5" />,
    Bird: <Bird className="w-5 h-5" />,
  };

  const hasContactInfo = pet.submitted_by_email || pet.contact_phone || pet.contact_facebook || pet.contact_instagram;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Centered Modal Container - respects navbar and bottom space */}
      <div
        className="w-full max-w-2xl max-h-[calc(100vh-120px)] mt-20 bg-[#161B22]/98 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl transform transition-all duration-300 ease-out flex flex-col overflow-hidden"
        style={{ animation: 'modalFadeIn 0.3s ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed at top of modal */}
        <div className="p-5 flex justify-between items-start bg-[#0D1117] border-b border-white/10 shrink-0">
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-2xl font-bold text-white">{pet.name}</h2>
              <Link
                to={`/adopt/${pet.id}`}
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-full transition-all duration-300"
              >
                <ExternalLink size={14} />
                Full Page
              </Link>
            </div>
            <p className="text-sm text-gray-400 mt-1">{pet.breed}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors ml-2"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {/* Photos */}
          <div className="space-y-3">
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-white/10">
              <img src={pet.photos[0]} alt={pet.name} className="w-full h-full object-cover" />
            </div>
            {pet.photos.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {pet.photos.map((photo, index) => (
                  <div key={index} className={`aspect-square rounded-lg overflow-hidden border ${index === 0 ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-white/10'} cursor-pointer hover:opacity-80 transition-opacity`}>
                    <img src={photo} alt={`${pet.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 p-3 rounded-lg border border-white/5">
              <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Gender</span>
              <span className={`font-semibold ${pet.gender === 'Male' ? 'text-blue-400' : 'text-pink-400'}`}>{pet.gender}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-lg border border-white/5">
              <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Age</span>
              <span className="text-white">{pet.age} years</span>
            </div>
            <div className="bg-white/5 p-3 rounded-lg border border-white/5">
              <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Size</span>
              <span className="text-white">{pet.size}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-lg border border-white/5">
              <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Species</span>
              <span className="text-white flex items-center gap-2">{speciesIcon[pet.species as keyof typeof speciesIcon]} {pet.species}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-400 text-sm bg-blue-500/5 p-3 rounded-lg border border-blue-500/10">
            <MapPin size={16} className="text-blue-400" />
            <span>{pet.location}</span>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-white mb-2 text-lg">About {pet.name}</h3>
            <p className="text-gray-300 leading-relaxed text-sm">{pet.description}</p>
          </div>

          {/* Tags */}
          <div>
            <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Personality</h3>
            <div className="flex flex-wrap gap-2">
              {pet.personality_tags.map(tag => (
                <span key={tag} className="text-xs font-medium bg-white/10 text-white px-3 py-1.5 rounded-full border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Details Lists */}
          <div className="grid grid-cols-1 gap-6">
            <div>
              <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Medical History</h3>
              <ul className="space-y-2">
                {pet.health_status.map(status => (
                  <li key={status} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-green-400" />
                    </div>
                    {status}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Home Compatibility</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${pet.compatibility.kids ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                    {pet.compatibility.kids ? <Check size={12} className="text-green-400" /> : <X size={12} className="text-red-400" />}
                  </div>
                  Good with kids
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${pet.compatibility.other_pets ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                    {pet.compatibility.other_pets ? <Check size={12} className="text-green-400" /> : <X size={12} className="text-red-400" />}
                  </div>
                  Good with other pets
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${pet.compatibility.needs_yard ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                    {pet.compatibility.needs_yard ? <Check size={12} className="text-green-400" /> : <X size={12} className="text-red-400" />}
                  </div>
                  Needs a yard
                </li>
              </ul>
            </div>
          </div>

          {hasContactInfo && (
            <div className="bg-white/5 rounded-xl p-5 border border-white/10">
              <h3 className="font-semibold text-white mb-4">Contact Owner</h3>
              <div className="space-y-3">
                {pet.submitted_by_email && (
                  <a href={`mailto:${pet.submitted_by_email}`} className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg -mx-2">
                    <div className="p-2 bg-blue-500/10 rounded-lg"><Mail size={16} className="text-blue-400" /></div>
                    {pet.submitted_by_email}
                  </a>
                )}
                {pet.contact_phone && (
                  <a href={`tel:${pet.contact_phone}`} className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg -mx-2">
                    <div className="p-2 bg-green-500/10 rounded-lg"><Phone size={16} className="text-green-400" /></div>
                    {pet.contact_phone}
                  </a>
                )}
                {pet.contact_facebook && (
                  <a href={pet.contact_facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg -mx-2">
                    <div className="p-2 bg-[#1877F2]/10 rounded-lg"><Facebook size={16} className="text-[#1877F2]" /></div>
                    Facebook Profile
                  </a>
                )}
                {pet.contact_instagram && (
                  <a href={pet.contact_instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg -mx-2">
                    <div className="p-2 bg-[#E4405F]/10 rounded-lg"><Instagram size={16} className="text-[#E4405F]" /></div>
                    Instagram Profile
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer - Fixed at bottom */}
        <div className="p-5 border-t border-white/10 bg-[#0D1117] shrink-0">
          <Link to={`/adopt/${pet.id}/apply`} className="w-full flex items-center justify-center gap-2 py-3.5 px-6 font-bold text-white brand-gradient-bg rounded-lg hover:shadow-lg hover:shadow-blue-500/20 transform hover:-translate-y-0.5 transition-all duration-300">
            <HeartHandshake size={20} />
            Start Adoption Process
          </Link>
        </div>
      </div>
      <style>{`
        @keyframes modalFadeIn {
          from { 
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to { 
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.2);
        }
      `}</style>
    </div>
  );
};


export default PetDetailModal;