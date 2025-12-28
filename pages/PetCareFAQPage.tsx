import React, { useState } from 'react';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
    question: string;
    answer: string;
}

const faqData: FAQItem[] = [
    {
        question: "How do I prepare my home for a new pet?",
        answer: "Start by pet-proofing your home - remove toxic plants, secure loose wires, and set up a designated space with food, water, and bedding. Stock up on essentials like food, toys, and grooming supplies before bringing your pet home."
    },
    {
        question: "What should I feed my new pet?",
        answer: "Consult with your veterinarian about the best diet for your pet's age, size, and health needs. Stick to high-quality pet food and avoid human foods that can be toxic to pets like chocolate, grapes, and onions."
    },
    {
        question: "How often should I take my pet to the vet?",
        answer: "Puppies and kittens need multiple vet visits in their first year for vaccinations. Adult pets should have annual check-ups, while senior pets (7+ years) benefit from bi-annual visits."
    },
    {
        question: "How do I help my pet adjust to their new home?",
        answer: "Give your pet time and space to explore at their own pace. Maintain a consistent routine, provide plenty of positive reinforcement, and be patient as they adjust to their new environment."
    },
    {
        question: "What vaccinations does my pet need?",
        answer: "Core vaccinations vary by species. Dogs typically need rabies, distemper, parvovirus, and adenovirus vaccines. Cats need rabies, feline distemper, and feline herpesvirus vaccines. Your vet will create a vaccination schedule."
    },
    {
        question: "How much exercise does my pet need?",
        answer: "Exercise needs vary by species, breed, age, and health. Dogs generally need 30 minutes to 2 hours daily, while cats benefit from 15-30 minutes of play. Consult your vet for specific recommendations."
    },
    {
        question: "Should I spay or neuter my pet?",
        answer: "Yes, spaying/neutering prevents unwanted litters, reduces certain health risks, and can help with behavioral issues. Most vets recommend the procedure between 6-9 months of age."
    },
    {
        question: "How do I train my new pet?",
        answer: "Use positive reinforcement techniques - reward good behavior with treats and praise. Be consistent, patient, and start with basic commands. Consider professional training classes for dogs."
    }
];

const FAQAccordion: React.FC<{ item: FAQItem }> = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="brand-card border border-white/10 rounded-lg overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
            >
                <h3 className="text-lg font-semibold text-white pr-4">{item.question}</h3>
                {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-blue-400 flex-shrink-0" />
                ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
            </button>
            {isOpen && (
                <div className="px-6 pb-4">
                    <p className="text-gray-400 leading-relaxed">{item.answer}</p>
                </div>
            )}
        </div>
    );
};

const PetCareFAQPage: React.FC = () => {
    return (
        <div className="pt-32 pb-20">
            <AnimatedWrapper className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-white mb-4">Pet Care FAQ</h1>
                    <p className="text-xl text-gray-400">
                        Common questions about caring for your new furry friend
                    </p>
                </div>

                <div className="space-y-4">
                    {faqData.map((item, index) => (
                        <FAQAccordion key={index} item={item} />
                    ))}
                </div>

                <div className="mt-12 brand-card p-8 rounded-xl border border-white/10 text-center">
                    <h2 className="text-2xl font-bold text-white mb-4">Still have questions?</h2>
                    <p className="text-gray-400 mb-6">
                        Can't find what you're looking for? Reach out to our support team.
                    </p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300"
                    >
                        Contact Us
                    </a>
                </div>
            </AnimatedWrapper>
        </div>
    );
};

export default PetCareFAQPage;
