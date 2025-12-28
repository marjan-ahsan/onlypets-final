import React from 'react';
import AnimatedWrapper from '../components/AnimatedWrapper';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <div className="pt-32 pb-20">
            <AnimatedWrapper className="container mx-auto px-6 max-w-4xl">
                <h1 className="text-5xl font-bold text-white mb-8">Privacy Policy</h1>
                <p className="text-gray-400 mb-12">Last updated: December 19, 2024</p>

                <div className="space-y-8 text-gray-300">
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Introduction</h2>
                        <p className="leading-relaxed">
                            OnlyPets ("we", "our", or "us") is a platform that connects pet owners with potential adopters. We value your privacy and are committed to protecting your personal information. This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">OnlyPets is a Medium Only</h2>
                        <p className="leading-relaxed mb-4">
                            <strong>Important:</strong> OnlyPets acts solely as a platform to facilitate connections between pet owners/shelters and potential adopters. We do not:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>Own, possess, or control any pets listed on the platform</li>
                            <li>Verify the accuracy of pet listings or user information</li>
                            <li>Participate in adoption transactions or agreements</li>
                            <li>Assume responsibility for the well-being of listed pets</li>
                            <li>Guarantee the suitability of any pet for adoption</li>
                        </ul>
                        <p className="leading-relaxed mt-4">
                            All adoption arrangements, communications, and transactions occur directly between users. OnlyPets is not liable for any outcomes, disputes, or issues arising from these interactions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
                        <h3 className="text-xl font-semibold text-white mb-3">Information You Provide</h3>
                        <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                            <li>Name and contact information (email, phone number)</li>
                            <li>Pet listing details (photos, descriptions, location)</li>
                            <li>Social media profile links (optional)</li>
                            <li>Messages and communications through our platform</li>
                        </ul>

                        <h3 className="text-xl font-semibold text-white mb-3">Information Automatically Collected</h3>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>Browser type, IP address, and device information</li>
                            <li>Pages viewed and features used</li>
                            <li>Pet favorites and search preferences (stored locally)</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>To display pet listings and facilitate connections</li>
                            <li>To enable communication between pet listers and adopters</li>
                            <li>To improve our platform and user experience</li>
                            <li>To send important updates about your listings or adoption requests</li>
                            <li>To prevent fraud and ensure platform security</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Information Sharing</h2>
                        <p className="leading-relaxed mb-4">We do not sell your personal information. We may share information:</p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>With other users for the purpose of pet adoption (e.g., contact details visible in listings)</li>
                            <li>With service providers who assist in operating our platform</li>
                            <li>When required by law or to protect our legal rights</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Data Security</h2>
                        <p className="leading-relaxed">
                            We implement reasonable security measures to protect your information. However, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security of your data.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Your Rights</h2>
                        <p className="leading-relaxed mb-4">You have the right to:</p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>Access and review your personal information</li>
                            <li>Request correction of inaccurate data</li>
                            <li>Delete your account and associated data</li>
                            <li>Opt-out of marketing communications</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Cookies and Local Storage</h2>
                        <p className="leading-relaxed">
                            We use local storage to save your theme preferences and pet favorites. This data is stored on your device and can be cleared at any time through your browser settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Children's Privacy</h2>
                        <p className="leading-relaxed">
                            Our platform is not intended for users under 13 years of age. We do not knowingly collect information from children.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Changes to This Policy</h2>
                        <p className="leading-relaxed">
                            We may update this Privacy Policy from time to time. We will notify you of significant changes by posting a notice on our platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
                        <p className="leading-relaxed">
                            If you have questions about this Privacy Policy, please contact us through our Contact page or email support@onlypets.com.
                        </p>
                    </section>
                </div>
            </AnimatedWrapper>
        </div>
    );
};

export default PrivacyPolicyPage;
