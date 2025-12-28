import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { PawPrint, CheckCircle, LoaderCircle, Mail, Phone, Facebook, Instagram, Eye, EyeOff, X, LogIn } from 'lucide-react';

const FormSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="brand-card p-4 sm:p-6 md:p-8 rounded-xl border border-white/10">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">{title}</h2>
        {children}
    </div>
);

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input {...props} className={`w-full bg-[#0D1117] border border-white/20 rounded-lg px-3 sm:px-4 py-3 sm:py-2.5 text-sm sm:text-base text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed ${props.className}`} />
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
    <textarea {...props} className={`w-full bg-[#0D1117] border border-white/20 rounded-lg px-3 sm:px-4 py-3 sm:py-2.5 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${props.className}`} />
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (props) => (
    <select {...props} className={`w-full bg-[#0D1117] border border-white/20 rounded-lg px-3 sm:px-4 py-3 sm:py-2.5 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#3B82F6] appearance-none ${props.className}`} />
);

const TagButton: React.FC<{ option: string, isSelected: boolean, onClick: () => void }> = ({ option, isSelected, onClick }) => {
    return (
        <button type="button" onClick={onClick} className={`px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm rounded-full transition-colors duration-200 touch-manipulation ${isSelected ? 'brand-gradient-bg text-white' : 'bg-white/10 hover:bg-white/20'}`}>{option}</button>
    )
};

const ListPetPage: React.FC = () => {
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [isLogin, setIsLogin] = useState(true);
    const [listerData, setListerData] = useState<any>(null);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const [uploadLoading, setUploadLoading] = useState(false);

    // Auth state
    const [authEmail, setAuthEmail] = useState('');
    const [authPassword, setAuthPassword] = useState('');
    const [authName, setAuthName] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [authError, setAuthError] = useState<string | null>(null);
    const [authLoading, setAuthLoading] = useState(false);

    // Form state
    const [name, setName] = useState('');
    const [species, setSpecies] = useState<'Dog' | 'Cat' | 'Rabbit' | 'Bird' | 'Hamster' | 'Guinea Pig' | 'Fish' | 'Turtle' | 'Ferret' | 'Parrot'>('Dog');
    const [breed, setBreed] = useState('');
    const [age, setAge] = useState(0);
    const [gender, setGender] = useState<'Male' | 'Female'>('Male');
    const [size, setSize] = useState<'Small' | 'Medium' | 'Large'>('Medium');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [personality_tags, setPersonalityTags] = useState<string[]>([]);
    const [health_status, setHealthStatus] = useState<string[]>([]);
    const [compatibility, setCompatibility] = useState({ kids: false, other_pets: false, needs_yard: false });
    const [submitted_by_email, setSubmittedByEmail] = useState('');
    const [contact_phone, setContactPhone] = useState('');
    const [contact_facebook, setContactFacebook] = useState('');
    const [contact_instagram, setContactInstagram] = useState('');
    const [photoFiles, setPhotoFiles] = useState<FileList | null>(null);
    const [facebookError, setFacebookError] = useState<string | null>(null);
    const [instagramError, setInstagramError] = useState<string | null>(null);

    useEffect(() => {
        const listerDataStr = localStorage.getItem('listerData');
        if (listerDataStr) {
            const data = JSON.parse(listerDataStr);
            setListerData(data);
            setSubmittedByEmail(data.email);
            setContactPhone(data.phone || '');
            setContactFacebook(data.facebook || '');
            setContactInstagram(data.instagram || '');
        }
    }, []);

    // Handle escape key for modal
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && showLoginModal) {
                setShowLoginModal(false);
            }
        };

        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [showLoginModal]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        setUploadError(null);
        setPhotoFiles(files);

        if (files && files.length > 0) {
            // Validate file size (5MB max per file)
            const MAX_SIZE = 5 * 1024 * 1024; // 5MB
            const invalidFiles = Array.from(files).filter((file: File) => file.size > MAX_SIZE);

            if (invalidFiles.length > 0) {
                setUploadError(`Some files are too large. Maximum size is 5MB per image.`);
                setImagePreviews([]);
                setPhotoFiles(null);
                e.target.value = ''; // Reset input
                return;
            }

            // Validate file types
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
            const invalidTypes = Array.from(files).filter((file: File) => !validTypes.includes(file.type));

            if (invalidTypes.length > 0) {
                setUploadError('Please upload only image files (JPEG, PNG, WebP, GIF).');
                setImagePreviews([]);
                setPhotoFiles(null);
                e.target.value = '';
                return;
            }

            setUploadLoading(true);
            const previews: string[] = [];
            let loadedCount = 0;

            Array.from(files).forEach((file) => {
                const reader = new FileReader();

                reader.onloadend = () => {
                    previews.push(reader.result as string);
                    loadedCount++;

                    if (loadedCount === files.length) {
                        setImagePreviews(previews);
                        setUploadLoading(false);
                    }
                };

                reader.onerror = () => {
                    setUploadError('Error reading file. Please try again.');
                    setUploadLoading(false);
                    setImagePreviews([]);
                    setPhotoFiles(null);
                };

                reader.readAsDataURL(file);
            });
        } else {
            setImagePreviews([]);
            setUploadLoading(false);
        }
    };

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setAuthError(null);
        setAuthLoading(true);

        try {
            if (isLogin) {
                // Login
                const { data, error } = await supabase.rpc('login_pet_lister', {
                    p_email: authEmail,
                    p_password: authPassword
                });

                if (error) throw error;

                if (data && data.length > 0 && data[0].success) {
                    const userData = data[0];
                    localStorage.setItem('listerData', JSON.stringify(userData));
                    setListerData(userData);
                    setSubmittedByEmail(userData.email);
                    setContactPhone(userData.phone || '');
                    setContactFacebook(userData.facebook || '');
                    setContactInstagram(userData.instagram || '');
                    setShowLoginModal(false);
                } else {
                    setAuthError(data[0]?.message || 'Invalid email or password');
                }
            } else {
                // Register
                const { data, error } = await supabase.rpc('register_pet_lister', {
                    p_email: authEmail,
                    p_password: authPassword,
                    p_name: authName || null,
                    p_phone: contact_phone || null,
                    p_facebook: contact_facebook || null,
                    p_instagram: contact_instagram || null
                });

                if (error) throw error;

                if (data && data.length > 0 && data[0].success) {
                    const userData = data[0];
                    localStorage.setItem('listerData', JSON.stringify(userData));
                    setListerData(userData);
                    setSubmittedByEmail(userData.email);
                    setShowLoginModal(false);
                } else {
                    setAuthError(data[0]?.message || 'Registration failed');
                }
            }
        } catch (err: any) {
            console.error('Auth error:', err);
            setAuthError(err.message || 'An error occurred');
        } finally {
            setAuthLoading(false);
        }
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target;
        setCompatibility(prev => ({ ...prev, [name]: checked }));
    };

    const handleTagToggle = (tag: string, group: 'personality_tags' | 'health_status') => {
        const tagState = group === 'personality_tags' ? personality_tags : health_status;
        const setTagState = group === 'personality_tags' ? setPersonalityTags : setHealthStatus;
        const newTags = tagState.includes(tag) ? tagState.filter(t => t !== tag) : [...tagState, tag];
        setTagState(newTags);
    };

    const validateFacebookUrl = (url: string): boolean => {
        if (!url) return true; // Empty is valid (optional field)
        const facebookPattern = /^(https?:\/\/)?(www\.)?(facebook\.com|fb\.com)\/.+$/i;
        return facebookPattern.test(url) || /^[a-zA-Z0-9.]+$/.test(url); // Allow username only
    };

    const validateInstagramUrl = (url: string): boolean => {
        if (!url) return true; // Empty is valid (optional field)
        const instagramPattern = /^(https?:\/\/)?(www\.)?instagram\.com\/.+$/i;
        return instagramPattern.test(url) || /^@?[a-zA-Z0-9._]+$/.test(url); // Allow @username or username
    };

    const handleFacebookChange = (value: string) => {
        setContactFacebook(value);
        if (value && !validateFacebookUrl(value)) {
            setFacebookError('Please enter a valid Facebook profile URL or username');
        } else {
            setFacebookError(null);
        }
    };

    const handleInstagramChange = (value: string) => {
        setContactInstagram(value);
        if (value && !validateInstagramUrl(value)) {
            setInstagramError('Please enter a valid Instagram profile URL or username');
        } else {
            setInstagramError(null);
        }
    };

    const validateForm = () => {
        if (!name.trim()) {
            setError("Pet name is required.");
            return false;
        }
        if (age < 0 || age > 30) {
            setError("Please enter a valid age (0-30 years).");
            return false;
        }
        if (!breed.trim()) {
            setError("Breed is required.");
            return false;
        }
        if (!location.trim()) {
            setError("Location is required.");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (submitted_by_email && !emailRegex.test(submitted_by_email)) {
            setError("Please enter a valid email address.");
            return false;
        }

        const phoneRegex = /^\+?[\d\s-]{7,}$/;
        if (contact_phone && !phoneRegex.test(contact_phone)) {
            setError("Please enter a valid phone number.");
            return false;
        }

        if (contact_facebook && !validateFacebookUrl(contact_facebook)) {
            setError("Please enter a valid Facebook profile URL or username.");
            return false;
        }
        if (contact_instagram && !validateInstagramUrl(contact_instagram)) {
            setError("Please enter a valid Instagram profile URL or username.");
            return false;
        }

        if (!submitted_by_email && !contact_phone && !contact_facebook && !contact_instagram) {
            setError("Please provide at least one contact method (Email, Phone, Facebook, or Instagram).");
            return false;
        }

        if (!photoFiles || photoFiles.length === 0) {
            setError("Please upload at least one photo of your pet.");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!validateForm()) return;

        setSubmitting(true);

        try {
            let finalListerId = listerData?.id || null;
            let finalListerData = listerData;

            // Automatically create or get account if email is provided and user is not logged in
            if (submitted_by_email && !listerData) {
                const { data: listerResult, error: listerError } = await supabase.rpc('get_or_create_lister', {
                    p_email: submitted_by_email,
                    p_name: null,
                    p_phone: contact_phone || null,
                    p_facebook: contact_facebook || null,
                    p_instagram: contact_instagram || null
                });

                if (!listerError && listerResult) {
                    finalListerId = listerResult;

                    // Fetch the created/updated lister data
                    const { data: listerDataResult, error: fetchError } = await supabase
                        .from('pet_listers')
                        .select('id, email, name, phone, facebook, instagram')
                        .eq('id', finalListerId)
                        .single();

                    if (!fetchError && listerDataResult) {
                        finalListerData = listerDataResult;
                        // Store in localStorage for automatic login
                        localStorage.setItem('listerData', JSON.stringify(listerDataResult));
                        setListerData(listerDataResult);
                    }
                }
            }

            // For now, we'll use placeholder images. In production, you'd upload to Supabase Storage
            const photoUrls = imagePreviews.length > 0 ? imagePreviews : ['https://picsum.photos/seed/newpet/800/600'];

            const petToInsert = {
                name, species, breed, age, gender, size, location, description,
                personality_tags, health_status, compatibility, submitted_by_email,
                contact_phone, contact_facebook, contact_instagram,
                photos: photoUrls,
                status: 'pending_approval',
                lister_id: finalListerId
            };

            const { error } = await supabase.from('pets').insert([petToInsert]);

            if (error) {
                console.error("Error inserting pet:", error);
                setError("There was an error submitting your listing. Please try again.");
                setSubmitting(false);
            } else {
                setSubmitted(true);
                setSubmitting(false);
            }
        } catch (err: any) {
            console.error("Error in handleSubmit:", err);
            setError("There was an error submitting your listing. Please try again.");
            setSubmitting(false);
        }
    };

    const personalityOptions = ['Friendly', 'Playful', 'Calm', 'Energetic', 'Loyal', 'Shy', 'Curious'];
    const healthOptions = ['Vaccinated', 'Neutered', 'Spayed', 'Microchipped'];

    if (submitted) {
        return (
            <div className="pt-32">
                <AnimatedWrapper className="container mx-auto px-6 max-w-2xl text-center">
                    <CheckCircle className="w-24 h-24 text-green-400 mx-auto mb-6" />
                    <h1 className="text-4xl font-bold text-white">Listing Submitted for Review!</h1>
                    <p className="mt-4 text-lg text-gray-300">Thank you for helping a pet find a new home. Our team will review your submission shortly.</p>
                    <div className="mt-8 flex justify-center gap-4 flex-wrap">
                        <button onClick={() => navigate('/adopt')} className="px-6 py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300">
                            Browse Pets
                        </button>
                        {listerData && (
                            <button onClick={() => navigate('/user-dashboard')} className="px-6 py-3 font-semibold text-white bg-blue-500/20 border border-blue-500/50 rounded-full hover:bg-blue-500/30 transition-colors duration-300">
                                View My Dashboard
                            </button>
                        )}
                        <button onClick={() => window.location.reload()} className="px-6 py-3 font-semibold text-white bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-colors duration-300">
                            List Another Pet
                        </button>
                    </div>
                </AnimatedWrapper>
            </div>
        );
    }

    return (
        <div className="pt-24 md:pt-32 pb-12">
            <AnimatedWrapper className="container mx-auto px-4 sm:px-6 max-w-5xl">
                <div className="text-center mb-8 md:mb-12">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white flex-grow">List Your Pet for Adoption</h1>
                        {!listerData && (
                            <button
                                onClick={() => setShowLoginModal(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors duration-300 text-sm"
                            >
                                <LogIn size={18} />
                                Already Listed?
                            </button>
                        )}
                        {listerData && (
                            <button
                                onClick={() => navigate('/user-dashboard')}
                                className="flex items-center gap-2 px-4 py-2 brand-gradient-bg rounded-full hover:scale-105 transition-all duration-300 text-sm"
                            >
                                <Eye size={18} />
                                My Dashboard
                            </button>
                        )}
                    </div>
                    <p className="mt-3 md:mt-4 max-w-2xl mx-auto text-sm sm:text-base text-gray-400">Fill out the form below to create a loving profile for your pet and find them the perfect new home.</p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6 md:space-y-8">
                    {error && <div className="bg-red-900/50 text-red-300 p-4 rounded-lg text-sm border border-red-500/50">{error}</div>}

                    <FormSection title="Basic Information">
                        <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div><label className="block text-sm font-medium text-gray-300 mb-2">Pet's Name</label><Input value={name} onChange={(e) => setName(e.target.value)} required /></div>
                                <div><label className="block text-sm font-medium text-gray-300 mb-2">Species</label><Select value={species} onChange={(e) => setSpecies(e.target.value as any)}><option>Dog</option><option>Cat</option><option>Rabbit</option><option>Bird</option></Select></div>
                                <div><label className="block text-sm font-medium text-gray-300 mb-2">Breed</label><Input value={breed} onChange={(e) => setBreed(e.target.value)} required /></div>
                                <div><label className="block text-sm font-medium text-gray-300 mb-2">Age (years)</label><Input type="number" value={age || ''} onChange={(e) => setAge(e.target.value === '' ? 0 : Number(e.target.value))} required min="0" /></div>
                                <div><label className="block text-sm font-medium text-gray-300 mb-2">Gender</label><Select value={gender} onChange={(e) => setGender(e.target.value as any)}><option>Male</option><option>Female</option></Select></div>
                                <div><label className="block text-sm font-medium text-gray-300 mb-2">Size</label><Select value={size} onChange={(e) => setSize(e.target.value as any)}><option>Small</option><option>Medium</option><option>Large</option></Select></div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Location (City, State)</label>
                                <Input value={location} onChange={(e) => setLocation(e.target.value)} required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Species *</label>
                                <select
                                    value={species}
                                    onChange={(e) => setSpecies(e.target.value as 'Dog' | 'Cat' | 'Rabbit' | 'Bird' | 'Hamster' | 'Guinea Pig' | 'Fish' | 'Turtle' | 'Ferret' | 'Parrot')}
                                    required className="w-full bg-[#0D1117] border border-white/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                                >
                                    <option value="">Select Species</option>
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
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                                <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Tell everyone about your pet's story and personality..." />
                            </div>
                        </div>
                    </FormSection>

                    <FormSection title="Personality & Health">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-3">Personality Tags (select all that apply)</label>
                                <div className="flex flex-wrap gap-3">{personalityOptions.map(tag => <TagButton key={tag} option={tag} isSelected={personality_tags.includes(tag)} onClick={() => handleTagToggle(tag, 'personality_tags')} />)}</div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-3">Health Status</label>
                                <div className="flex flex-wrap gap-3">{healthOptions.map(tag => <TagButton key={tag} option={tag} isSelected={health_status.includes(tag)} onClick={() => handleTagToggle(tag, 'health_status')} />)}</div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-3">Compatibility</label>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input type="checkbox" name="kids" checked={compatibility.kids} onChange={handleCheckboxChange} className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-800" />
                                        <span className="text-gray-300">Good with kids</span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input type="checkbox" name="other_pets" checked={compatibility.other_pets} onChange={handleCheckboxChange} className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-800" />
                                        <span className="text-gray-300">Good with other pets</span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input type="checkbox" name="needs_yard" checked={compatibility.needs_yard} onChange={handleCheckboxChange} className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-800" />
                                        <span className="text-gray-300">Needs a yard</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </FormSection>

                    <FormSection title="Photos & Contact">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Pet Photos <span className="text-red-400">*</span></label>
                            <Input type="file" multiple accept="image/*" required onChange={handleFileChange} className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                            <p className="text-xs text-gray-400 mt-2">Please upload at least one photo (max 5MB per image)</p>

                            {uploadError && (
                                <div className="mt-3 bg-red-900/50 text-red-300 p-3 rounded-lg text-sm border border-red-500/50">
                                    {uploadError}
                                </div>
                            )}

                            {uploadLoading && (
                                <div className="mt-4 flex items-center gap-2 text-blue-400">
                                    <LoaderCircle size={20} className="animate-spin" />
                                    <span className="text-sm">Processing images...</span>
                                </div>
                            )}

                            {imagePreviews.length > 0 && !uploadLoading && (
                                <>
                                    <div className="mt-3 text-sm text-gray-400">
                                        {imagePreviews.length} image{imagePreviews.length > 1 ? 's' : ''} uploaded
                                    </div>
                                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                        {imagePreviews.map((preview, index) => (
                                            <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-white/20">
                                                <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="mt-6">
                            <label className="block text-sm font-medium text-gray-300 mb-2">Your Contact Information</label>
                            <p className="text-xs text-gray-400 mb-4">Provide at least one method for potential adopters to reach you.</p>
                            <div className="space-y-3">
                                {/* Email Input */}
                                <div className="flex items-center gap-3">
                                    <div className="flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                                        <Mail size={20} className="text-blue-400" />
                                    </div>
                                    <div className="flex-1">
                                        <Input
                                            type="email"
                                            value={submitted_by_email}
                                            onChange={(e) => setSubmittedByEmail(e.target.value)}
                                            placeholder="you@example.com"
                                            disabled={!!listerData}
                                            aria-label="Email address"
                                        />
                                    </div>
                                </div>

                                {/* Phone Input */}
                                <div className="flex items-center gap-3">
                                    <div className="flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                                        <Phone size={20} className="text-blue-400" />
                                    </div>
                                    <div className="flex-1">
                                        <Input
                                            type="tel"
                                            value={contact_phone}
                                            onChange={(e) => setContactPhone(e.target.value)}
                                            placeholder="Phone Number"
                                            aria-label="Phone number"
                                        />
                                    </div>
                                </div>

                                {/* Facebook Input */}
                                <div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                                            <Facebook size={20} className="text-blue-400" />
                                        </div>
                                        <div className="flex-1">
                                            <Input
                                                type="text"
                                                value={contact_facebook}
                                                onChange={(e) => handleFacebookChange(e.target.value)}
                                                placeholder="facebook.com/your-profile"
                                                aria-label="Facebook profile URL"
                                                className={facebookError ? 'border-red-500' : ''}
                                            />
                                        </div>
                                    </div>
                                    {facebookError && (
                                        <p className="text-red-400 text-xs mt-1 ml-14">{facebookError}</p>
                                    )}
                                </div>

                                {/* Instagram Input */}
                                <div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                                            <Instagram size={20} className="text-blue-400" />
                                        </div>
                                        <div className="flex-1">
                                            <Input
                                                type="text"
                                                value={contact_instagram}
                                                onChange={(e) => handleInstagramChange(e.target.value)}
                                                placeholder="instagram.com/your-username"
                                                aria-label="Instagram username"
                                                className={instagramError ? 'border-red-500' : ''}
                                            />
                                        </div>
                                    </div>
                                    {instagramError && (
                                        <p className="text-red-400 text-xs mt-1 ml-14">{instagramError}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </FormSection>

                    <div className="flex justify-center sm:justify-end pt-4">
                        <button type="submit" disabled={submitting} className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 sm:py-3 px-8 sm:px-10 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation text-base sm:text-sm">
                            {submitting ? (
                                <><LoaderCircle size={20} className="animate-spin" /> Submitting...</>
                            ) : (
                                <><PawPrint size={20} /> Submit for Review</>
                            )}
                        </button>
                    </div>
                </form>
            </AnimatedWrapper>

            {/* Login/Register Modal */}
            {showLoginModal && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setShowLoginModal(false)}>
                    <div className="brand-card p-6 sm:p-8 rounded-xl border border-white/10 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-white">{isLogin ? 'Login' : 'Create Account'}</h2>
                            <button onClick={() => setShowLoginModal(false)} className="text-gray-400 hover:text-white">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleAuth} className="space-y-4">
                            {authError && <div className="bg-red-900/50 text-red-300 p-3 rounded-lg text-sm border border-red-500/50">{authError}</div>}

                            {!isLogin && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Name (Optional)</label>
                                    <Input value={authName} onChange={(e) => setAuthName(e.target.value)} placeholder="Your name" />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                                <Input type="email" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} placeholder="you@example.com" required />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                                <div className="relative">
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        value={authPassword}
                                        onChange={(e) => setAuthPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        className="pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={authLoading}
                                className="w-full py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300 disabled:opacity-50"
                            >
                                {authLoading ? <LoaderCircle size={20} className="animate-spin mx-auto" /> : (isLogin ? 'Login' : 'Create Account')}
                            </button>

                            <div className="text-center text-sm text-gray-400">
                                {isLogin ? "Don't have an account? " : "Already have an account? "}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsLogin(!isLogin);
                                        setAuthError(null);
                                    }}
                                    className="text-blue-400 hover:text-blue-300 font-medium"
                                >
                                    {isLogin ? 'Sign up' : 'Login'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ListPetPage;