import React from 'react';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { Heart, Home, Utensils, Activity, Stethoscope, Scissors, Book, AlertCircle } from 'lucide-react';

interface GuideSection {
    icon: React.ReactNode;
    title: string;
    content: string[];
}

const guideSections: GuideSection[] = [
    {
        icon: <Home className="w-8 h-8" />,
        title: "Preparing Your Home",
        content: [
            "Remove toxic plants and secure hazardous items",
            "Set up a comfortable sleeping area",
            "Create a designated feeding station",
            "Pet-proof electrical cords and small objects",
            "Install baby gates if needed for restricted areas"
        ]
    },
    {
        icon: <Utensils className="w-8 h-8" />,
        title: "Nutrition & Feeding",
        content: [
            "Choose high-quality, age-appropriate pet food",
            "Establish a consistent feeding schedule",
            "Provide fresh water at all times",
            "Avoid toxic foods (chocolate, grapes, onions, etc.)",
            "Monitor portion sizes to prevent obesity"
        ]
    },
    {
        icon: <Activity className="w-8 h-8" />,
        title: "Exercise & Play",
        content: [
            "Provide daily physical activity appropriate for your pet",
            "Engage in interactive play sessions",
            "Rotate toys to keep them interesting",
            "Consider puzzle toys for mental stimulation",
            "Socialize your pet with other animals and people"
        ]
    },
    {
        icon: <Stethoscope className="w-8 h-8" />,
        title: "Health & Wellness",
        content: [
            "Schedule regular veterinary check-ups",
            "Keep vaccinations up to date",
            "Administer flea, tick, and heartworm prevention",
            "Monitor for signs of illness or discomfort",
            "Maintain dental hygiene with regular brushing"
        ]
    },
    {
        icon: <Scissors className="w-8 h-8" />,
        title: "Grooming",
        content: [
            "Brush your pet regularly to prevent matting",
            "Trim nails every 3-4 weeks",
            "Bathe as needed based on breed and activity",
            "Clean ears weekly to prevent infections",
            "Check and clean teeth regularly"
        ]
    },
    {
        icon: <Book className="w-8 h-8" />,
        title: "Training & Behavior",
        content: [
            "Start training early with positive reinforcement",
            "Be consistent with commands and rules",
            "Socialize your pet from a young age",
            "Address behavioral issues promptly",
            "Consider professional training if needed"
        ]
    }
];

const GuideCard: React.FC<{ section: GuideSection }> = ({ section }) => {
    return (
        <div className="brand-card p-6 rounded-xl border border-white/10 hover:border-blue-500/30 transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 brand-gradient-bg text-white rounded-lg">
                    {section.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{section.title}</h3>
            </div>
            <ul className="space-y-2">
                {section.content.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-400">
                        <span className="text-blue-400 mt-1">•</span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const PetCareGuidePage: React.FC = () => {
    return (
        <div className="pt-32 pb-20">
            <AnimatedWrapper className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-white mb-4">Pet Care Guide</h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Everything you need to know to keep your pet happy, healthy, and thriving
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {guideSections.map((section, index) => (
                        <GuideCard key={index} section={section} />
                    ))}
                </div>

                <div className="brand-card p-8 rounded-xl border border-yellow-500/30 bg-yellow-500/5">
                    <div className="flex items-start gap-4">
                        <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Important Reminder</h3>
                            <p className="text-gray-300 leading-relaxed">
                                Every pet is unique and may have specific needs based on their breed, age, and health condition.
                                Always consult with your veterinarian for personalized advice and care recommendations.
                                In case of emergency, contact your vet or nearest animal hospital immediately.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <a
                        href="/contact"
                        className="inline-block px-8 py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300"
                    >
                        Need More Help? Contact Us
                    </a>
                </div>
            </AnimatedWrapper>
        </div>
    );
};

export default PetCareGuidePage;
