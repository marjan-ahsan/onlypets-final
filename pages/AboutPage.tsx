import React from 'react';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { Target, Eye, Heart, Shield, Users, Rocket, PawPrint } from 'lucide-react';
import { Link } from 'react-router-dom';

const timelineEvents = [
  { year: '2022', title: 'The Spark', description: 'A small group of pet lovers dream of a better way to connect pets with families.' },
  { year: '2023', title: 'Platform Launch', description: 'OnlyPets goes live, celebrating our first successful adoption within 24 hours.' },
  { year: '2024', title: '1,000 Lives Changed', description: 'We hit a major milestone, having facilitated over a thousand adoptions across the country.' },
  { year: 'Today', title: 'Growing Our Pack', description: 'Continuously improving our platform and expanding our community of happy pets and people.' },
];

const ValueCard: React.FC<{ icon: React.ReactNode; title: string; description: string; }> = ({ icon, title, description }) => (
    <div className="brand-card p-6 rounded-xl border border-white/10">
        <div className="p-3 inline-block bg-white/10 text-blue-400 rounded-lg mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
    </div>
);

const TimelineItem: React.FC<{ event: typeof timelineEvents[0], isLast: boolean }> = ({ event, isLast }) => (
    <div className="relative pl-12 pb-12">
        {!isLast && <div className="absolute left-[1.1rem] top-5 h-full w-0.5 bg-white/10"></div>}
        <div className="absolute left-0 top-2 flex items-center justify-center h-9 w-9 rounded-full brand-gradient-bg font-bold text-white">
            <Rocket size={18} />
        </div>
        <p className="text-sm font-semibold text-blue-400 mb-1">{event.year}</p>
        <h3 className="text-xl font-bold mb-2 text-white">{event.title}</h3>
        <p className="text-gray-400">{event.description}</p>
    </div>
);

const AboutPage: React.FC = () => {
  return (
    <div className="overflow-hidden">
        {/* Hero Section */}
        <div className="relative pt-48 pb-32 text-center">
            <div className="absolute inset-0 -z-10 bg-grid-white/[0.05]"></div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-[#0D1117]"></div>
             <img src="https://picsum.photos/seed/about-hero/1920/1080" alt="Happy pet with owner" className="absolute inset-0 w-full h-full object-cover -z-20 opacity-20" />
            <AnimatedWrapper className="container mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
                Fueling a <span className="brand-gradient-text">Passion for Paws</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300">
                We're a team of animal lovers and tech enthusiasts dedicated to making pet adoption a seamless and joyful experience for everyone.
            </p>
            </AnimatedWrapper>
        </div>

        {/* Mission & Vision Section */}
        <section className="py-20">
            <AnimatedWrapper className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="brand-card p-8 rounded-2xl border border-white/10">
                        <div className="flex items-center gap-4 mb-4">
                            <Target className="w-10 h-10 text-blue-400" />
                            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
                        </div>
                        <p className="text-gray-400">To connect every adoptable pet with a loving, forever home through a simple, trustworthy, and joyful digital experience. We bridge the gap between pets in need and the people ready to love them.</p>
                    </div>
                     <div className="brand-card p-8 rounded-2xl border border-white/10">
                        <div className="flex items-center gap-4 mb-4">
                            <Eye className="w-10 h-10 text-blue-400" />
                            <h2 className="text-3xl font-bold text-white">Our Vision</h2>
                        </div>
                        <p className="text-gray-400">We envision a world where no adoptable pet is left without a home. A future where technology and compassion work hand-in-hand to create happy families of all species, shapes, and sizes.</p>
                    </div>
                </div>
            </AnimatedWrapper>
        </section>

         {/* Our Journey / Timeline Section */}
        <section className="py-20">
            <AnimatedWrapper className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white">Our Journey</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-gray-400">From a simple idea to a thriving community, here's how OnlyPets came to be.</p>
                </div>
                <div className="max-w-2xl mx-auto">
                    {timelineEvents.map((event, index) => (
                        <TimelineItem key={event.year} event={event} isLast={index === timelineEvents.length - 1} />
                    ))}
                </div>
            </AnimatedWrapper>
        </section>

        {/* Our Values Section */}
        <section className="py-20">
            <AnimatedWrapper className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-white">Our Core Values</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-gray-400">The principles that guide every decision we make and every feature we build.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <ValueCard icon={<Heart />} title="Compassion" description="Every pet deserves dignity, respect, and a chance at a happy life. Empathy is at the heart of our work." />
                    <ValueCard icon={<Shield />} title="Trust & Safety" description="We prioritize the well-being of animals and adopters through verification and community guidelines." />
                    <ValueCard icon={<Users />} title="Community" description="We're more than a platform; we're a supportive network for pet lovers to connect and share." />
                    <ValueCard icon={<Rocket />} title="Innovation" description="Leveraging technology to solve real-world problems and make adoption easier and more effective." />
                </div>
            </AnimatedWrapper>
        </section>

        {/* Join Us CTA */}
        <section className="py-20">
            <AnimatedWrapper className="container mx-auto px-6 text-center">
                 <h2 className="text-4xl font-bold text-white">Be a Part of the Story</h2>
                 <p className="mt-4 max-w-2xl mx-auto text-gray-400">Whether you're looking to adopt, or need to find a new home for your pet, you can make a difference. Join our community and help us change more lives.</p>
                  <div className="mt-10 flex justify-center gap-4">
                    <Link to="/adopt" className="px-8 py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300">
                      Find a Friend
                    </Link>
                    <Link to="/list-pet" className="px-8 py-3 font-semibold text-white bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-colors duration-300">
                      Rehome a Pet
                    </Link>
                </div>
            </AnimatedWrapper>
        </section>

    </div>
  );
};

export default AboutPage;
