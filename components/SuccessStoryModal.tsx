import React from 'react';
import { SuccessStory } from '../types';
import { X, Quote } from 'lucide-react';

interface SuccessStoryModalProps {
  story: SuccessStory;
  onClose: () => void;
}

const SuccessStoryModal: React.FC<SuccessStoryModalProps> = ({ story, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="brand-card w-full max-w-2xl rounded-2xl border border-white/10 p-8 relative text-center"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20">
          <X size={20} />
        </button>
        <img
          src={(story.image === 'max' ? '/max.png' : story.image === 'bella' ? '/bella.png' : story.image === 'charlie' ? '/charlie.png' : '/favicon.png')}
          alt={story.pet_name}
          className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-500 mb-4"
        />
        <h2 className="text-3xl font-bold text-white">{story.pet_name} & {story.adopter_name}</h2>
        <p className="text-sm text-gray-400 mt-1">A Heartwarming Tail</p>
        <Quote className="text-blue-500 w-10 h-10 mx-auto my-6" />
        <p className="text-lg text-gray-300 italic">"{story.story}"</p>
      </div>
    </div>
  );
};

export default SuccessStoryModal;