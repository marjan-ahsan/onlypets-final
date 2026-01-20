import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Pet } from '../types';
import { supabase } from '../lib/supabaseClient';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { CheckCircle, ArrowLeft, LoaderCircle } from 'lucide-react';

// Define Input and Textarea components OUTSIDE to prevent re-creation
const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`w-full bg-[#0D1117] border border-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-white ${props.className || ''}`} />
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea {...props} className={`w-full bg-[#0D1117] border border-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-white ${props.className || ''}`} />
);

const AdoptionFormPage: React.FC = () => {
  const { petId } = useParams();
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');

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


  const validateForm = () => {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(applicantEmail)) {
      setFormError("Please enter a valid email address.");
      return false;
    }

    // Phone validation (numeric only, at least 7 digits)
    const phoneRegex = /^\+?[\d\s-]{7,}$/;
    if (applicantPhone && !phoneRegex.test(applicantPhone)) {
      setFormError("Please enter a valid phone number.");
      return false;
    }

    if (applicantName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return false;
    }

    if (applicantMessage.trim().length < 10) {
      setFormError("Please provide a bit more detail in your message (at least 10 characters).");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pet) return;

    setFormError(null);
    if (!validateForm()) return;

    setSubmitting(true);

    const { error } = await supabase
      .from('adoption_requests')
      .insert([{
        pet_id: pet.id,
        applicant_name: applicantName,
        applicant_email: applicantEmail,
        applicant_phone: applicantPhone,
        applicant_message: applicantMessage,
        status: 'pending',
      }]);

    if (error) {
      console.error("Error submitting application (Full):", JSON.stringify(error, null, 2));
      alert(`Submission Error: ${error.message || JSON.stringify(error)}`); // Temporary alert to see error immediately
      setFormError(`There was an error submitting your application: ${error.message || 'Unknown error'}`);
      setSubmitting(false);
    } else {
      setSubmitted(true);
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-48 text-center flex flex-col items-center justify-center">
        <LoaderCircle className="w-12 h-12 animate-spin text-blue-500" />
        <p className="text-gray-400 mt-4">Loading pet details...</p>
      </div>
    );
  }

  if (error || !pet) {
    return (
      <div className="pt-32 text-center">
        <h1 className="text-3xl font-bold text-white">{error || 'Pet not found!'}</h1>
        <Link to="/adopt" className="mt-4 inline-block text-blue-400 hover:underline">Back to adoption page</Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="pt-32">
        <AnimatedWrapper className="container mx-auto px-6 max-w-2xl text-center">
          <CheckCircle className="w-24 h-24 text-green-400 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-white">Application Submitted!</h1>
          <p className="mt-4 text-lg text-gray-300">Thank you for your interest in adopting {pet.name}. The pet's owner has been notified and will be in touch with you soon.</p>
          <div className="mt-8">
            <Link to="/adopt" className="px-6 py-3 font-semibold text-white bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-colors duration-300">
              Back to All Pets
            </Link>
          </div>
        </AnimatedWrapper>
      </div>
    );
  }

  return (
    <div className="pt-32">
      <AnimatedWrapper className="container mx-auto px-6 max-w-3xl">
        <Link to={`/adopt/${pet.id}`} className="flex items-center gap-2 text-blue-400 hover:underline mb-8">
          <ArrowLeft size={16} /> Back to Pet Details
        </Link>
        <div className="flex items-center gap-6 mb-8">
          <img src={pet.photos[0]} alt={pet.name} className="w-32 h-32 rounded-full object-cover border-4 border-white/20" />
          <div>
            <p className="text-gray-400">You are applying to adopt</p>
            <h1 className="text-5xl font-bold text-white">{pet.name}</h1>
            <p className="text-lg text-gray-300">{pet.breed}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="brand-card p-8 rounded-xl border border-white/10 space-y-6">
          <h2 className="text-2xl font-bold text-white">Your Information</h2>
          {formError && <div className="bg-red-900/50 text-red-300 p-4 rounded-lg text-sm border border-red-500/50">{formError}</div>}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <Input
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <Input
                type="email"
                value={applicantEmail}
                onChange={(e) => setApplicantEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
            <Input
              type="tel"
              value={applicantPhone}
              onChange={(e) => setApplicantPhone(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Tell us about your home environment and why you'd be a great fit for {pet.name}.</label>
            <Textarea
              rows={5}
              value={applicantMessage}
              onChange={(e) => setApplicantMessage(e.target.value)}
              required
            />
          </div>
          <div className="pt-4 flex justify-end">
            <button type="submit" disabled={submitting} className="flex items-center justify-center gap-2 py-3 px-8 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
              {submitting ? <><LoaderCircle size={20} className="animate-spin" /> Submitting...</> : "Submit Application"}
            </button>
          </div>
        </form>
      </AnimatedWrapper>
    </div>
  );
};

export default AdoptionFormPage;