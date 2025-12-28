import React from 'react';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { Shield, AlertTriangle, Users, Eye } from 'lucide-react';

const GuidelineSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; }> = ({ title, icon, children }) => (
  <div className="brand-card p-8 rounded-xl border border-white/10">
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-white/10 text-blue-400 rounded-lg">{icon}</div>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
    </div>
    <div className="text-gray-400 space-y-3 prose prose-invert prose-p:text-gray-400 prose-li:text-gray-400">
      {children}
    </div>
  </div>
);

const SafetyPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20">
      <AnimatedWrapper className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Shield className="w-20 h-20 text-blue-500 mx-auto mb-4" />
          <h1 className="text-5xl font-bold text-white">Safety & Trust Center</h1>
          <p className="mt-4 text-lg text-gray-300">Your safety is our priority. Please review these guidelines to ensure a secure and positive experience for everyone in the OnlyPets community.</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          <div className="bg-yellow-900/50 text-yellow-300 p-6 rounded-lg text-sm border border-yellow-500/50 flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-lg mb-1">Important Disclaimer</h3>
              <p>OnlyPets serves as a platform to connect individuals looking to rehome their pets with potential adopters. We are not a party to any adoption agreements and do not conduct background checks, verify listings, or guarantee the health or temperament of any pet. All users are responsible for conducting their own due diligence and ensuring their safety. <strong>OnlyPets is not responsible for any scams, misrepresentations, or harm that may result from interactions initiated through our platform.</strong></p>
            </div>
          </div>

          <GuidelineSection title="Tips for Adopters" icon={<Users size={24} />}>
            <ul>
              <li><strong>Meet in Person:</strong> Always arrange to meet the pet and its current owner in a safe, public place. Never agree to have a pet shipped to you.</li>
              <li><strong>Avoid Upfront Payments:</strong> Be extremely wary of requests for money before you have met the pet. Scammers often ask for "deposits," "shipping fees," or "vaccination costs" for a pet that may not exist.</li>
              <li><strong>Ask Questions:</strong> Inquire about the pet's health history, temperament, and needs. Request veterinary records if available.</li>
              <li><strong>Trust Your Gut:</strong> If a situation feels uncomfortable or a deal seems too good to be true, it probably is. It's okay to walk away.</li>
              <li><strong>Bring a Friend:</strong> Whenever possible, bring a friend or family member with you to the meet-and-greet.</li>
            </ul>
          </GuidelineSection>

          <GuidelineSection title="Tips for Rehoming a Pet" icon={<Eye size={24} />}>
            <ul>
                <li><strong>Screen Applicants:</strong> Use our platform's messaging features to communicate with potential adopters initially. Ask them about their living situation, experience with pets, and why they are interested in your pet.</li>
                <li><strong>Protect Personal Information:</strong> Do not share your home address or other sensitive information until you are comfortable with a potential adopter.</li>
                <li><strong>Public Meet-ups:</strong> Arrange the first meeting in a neutral, public location like a park.</li>
                <li><strong>Verify Information:</strong> If you have concerns, you can ask for references, such as from a veterinarian or landlord (where permitted).</li>
                <li><strong>Rehoming Fee:</strong> While optional, a small rehoming fee can sometimes deter individuals with bad intentions. Be reasonable and transparent about it.</li>
            </ul>
          </GuidelineSection>
          
          <GuidelineSection title="Recognizing Red Flags" icon={<AlertTriangle size={24} />}>
            <ul>
                <li><strong>Pressure Tactics:</strong> Someone pressuring you to make a quick decision without meeting the pet.</li>
                <li><strong>Refusal to Meet:</strong> A user who makes excuses to avoid an in-person or video call meeting.</li>
                <li><strong>Sob Stories & Complicated Payments:</strong> Elaborate stories followed by requests for payment via wire transfer, gift cards, or other untraceable methods.</li>
                <li><strong>Poor Communication:</strong> Vague, generic messages, poor grammar, and a reluctance to provide specific details about the pet.</li>
            </ul>
          </GuidelineSection>

        </div>
      </AnimatedWrapper>
    </div>
  );
};

export default SafetyPage;