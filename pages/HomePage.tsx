import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { Award, CheckCircle, Heart, PawPrint, Users } from 'lucide-react';
import { SuccessStory } from '../types';
import SuccessStoryModal from '../components/SuccessStoryModal';
import ParallaxPets from '../components/ParallaxPets';
import { SUCCESS_STORIES_DATA } from '../constants';

const StatCard: React.FC<{ icon: React.ReactNode; value: string; label: string; }> = ({ icon, value, label }) => (
  <div className="flex flex-col items-center text-center">
    <div className="p-2.5 bg-white/10 rounded-full mb-2">{icon}</div>
    <div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest">{label}</p>
    </div>
  </div>
);

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; }> = ({ icon, title, description }) => (
  <div className="brand-card p-6 rounded-xl border border-white/10 transform hover:-translate-y-2 transition-transform duration-300">
    <div className="p-3 inline-block brand-gradient-bg text-white rounded-lg mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

const StepCard: React.FC<{ number: string; title: string; description: string; }> = ({ number, title, description }) => (
  <div className="relative">
    <div className="absolute -left-4 top-1 flex items-center justify-center h-10 w-10 rounded-full brand-gradient-bg font-bold text-white text-xl">{number}</div>
    <div className="pl-12">
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  </div>
);

const StoryCard: React.FC<{ story: SuccessStory; onClick: () => void; }> = ({ story, onClick }) => {
  const petImages: { [key: string]: string } = {
    'Max': '/max.png',
    'Bella': '/bella.png',
    'Charlie': '/charlie.png',
  };

  return (
    <div onClick={onClick} className="brand-card p-8 rounded-2xl border border-white/10 cursor-pointer transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center group bg-opacity-40 backdrop-blur-sm">
      <div className="relative w-32 h-32 mb-6">
        <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
        <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-white/10 group-hover:ring-blue-500/40 transition-all duration-500">
          <img
            src={petImages[story.pet_name] || '/favicon.png'}
            alt={story.pet_name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{story.pet_name} & {story.adopter_name}</h3>
      <p className="text-gray-400 text-sm leading-relaxed italic line-clamp-3">"{story.story}"</p>
    </div>
  );
};


const HomePage: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<SuccessStory | null>(null);

  return (
    <div className="overflow-hidden relative">
      <ParallaxPets />
      {/* Hero Section */}
      <div className="relative pt-48 pb-32 text-center">
        <div className="absolute inset-0 -z-10 bg-grid-white/[0.05]"></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-[#0D1117]"></div>
        <AnimatedWrapper className="container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Find Your <span className="brand-gradient-text">Fur-ever</span> Friend
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300">
            Welcome to OnlyPets, the premium platform for connecting loving homes with pets in need. Your new best friend is waiting.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link to="/adopt" className="px-8 py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300">
              Browse Pets
            </Link>
            <Link to="/list-pet" className="px-8 py-3 font-semibold text-white bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-colors duration-300">
              List Your Pet
            </Link>
          </div>
          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto justify-items-center">
            <StatCard icon={<Heart className="text-blue-400 w-6 h-6" />} value="1,200+" label="Lives Changed" />
            <StatCard icon={<PawPrint className="text-blue-400 w-6 h-6" />} value="500+" label="Active Listings" />
            <StatCard icon={<Users className="text-blue-400 w-6 h-6" />} value="5k+" label="Happy Families" />
          </div>
        </AnimatedWrapper>
      </div>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <AnimatedWrapper className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white">Why Choose OnlyPets?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">We provide a seamless, trustworthy, and heartwarming adoption experience from start to finish.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon={<CheckCircle />} title="Verified Listings" description="Every pet listing is reviewed by our team to ensure safety and legitimacy for all parties." />
            <FeatureCard icon={<Users />} title="Community Focused" description="Join a community of pet lovers and get support and advice throughout your journey." />
            <FeatureCard icon={<Award />} title="Premium Experience" description="Our modern platform makes finding and listing a pet a simple and enjoyable process." />
          </div>
        </AnimatedWrapper>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <AnimatedWrapper className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">Our Adoption Process</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">A simple, three-step journey to uniting you with your new companion.</p>
          </div>
          <div className="max-w-2xl mx-auto space-y-16">
            <StepCard number="1" title="Browse & Discover" description="Use our advanced filters to search for pets by species, breed, age, size, and location. Favorite the ones that catch your eye." />
            <StepCard number="2" title="Connect & Apply" description="Once you find a potential match, learn more on their detailed profile and submit a secure adoption application directly through our platform." />
            <StepCard number="3" title="Meet & Welcome Home" description="The pet owner will review your application and arrange a meet-and-greet. If it's a perfect match, finalize the adoption and welcome your new friend home!" />
          </div>
        </AnimatedWrapper>
      </section>

      {/* Success Stories Section */}
      <section className="py-20">
        <AnimatedWrapper className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white">Heartwarming Tails</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">Read stories from families who found their perfect companion through OnlyPets.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SUCCESS_STORIES_DATA.map(story => (
              <StoryCard key={story.id} story={story} onClick={() => setSelectedStory(story)} />
            ))}
          </div>
        </AnimatedWrapper>
      </section>

      {selectedStory && <SuccessStoryModal story={selectedStory} onClose={() => setSelectedStory(null)} />}
    </div>
  );
};

export default HomePage;
