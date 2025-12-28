import React from 'react';
import AnimatedWrapper from '../components/AnimatedWrapper';

const TermsPage: React.FC = () => {
    return (
        <div className="pt-32 pb-20">
            <AnimatedWrapper className="container mx-auto px-6 max-w-4xl">
                <h1 className="text-5xl font-bold text-white mb-8">Terms of Service & Copyright</h1>
                <p className="text-gray-400 mb-12">Last updated: December 19, 2024</p>

                <div className="space-y-8 text-gray-300">
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Agreement to Terms</h2>
                        <p className="leading-relaxed">
                            By accessing and using OnlyPets, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Platform Purpose & Disclaimer</h2>
                        <p className="leading-relaxed mb-4">
                            <strong>OnlyPets is a medium for connecting pet owners with potential adopters.</strong> We provide a platform only and do not:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>Own, manage, or control any pets listed</li>
                            <li>Verify pet information, health status, or user claims</li>
                            <li>Participate in or oversee adoption processes</li>
                            <li>Guarantee the accuracy of listings or communications</li>
                            <li>Assume liability for adoption outcomes or user interactions</li>
                        </ul>
                        <p className="leading-relaxed mt-4">
                            <strong>All users interact at their own risk.</strong> OnlyPets is not responsible for disputes, harm, or any issues arising from pet adoptions or user communications.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">User Responsibilities</h2>
                        <h3 className="text-xl font-semibold text-white mb-3">When Listing a Pet</h3>
                        <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                            <li>Provide accurate and truthful information</li>
                            <li>Only list pets you have authority to rehome</li>
                            <li>Respond to adoption inquiries in a timely manner</li>
                            <li>Comply with all applicable local, state, and federal laws</li>
                        </ul>

                        <h3 className="text-xl font-semibold text-white mb-3">When Adopting a Pet</h3>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>Verify pet information independently before adoption</li>
                            <li>Meet the pet and owner in person before finalizing</li>
                            <li>Ensure you can provide appropriate care and environment</li>
                            <li>Report suspicious or fraudulent listings</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Prohibited Activities</h2>
                        <p className="leading-relaxed mb-4">You may not:</p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>Post false, misleading, or fraudulent listings</li>
                            <li>Use the platform for commercial breeding or sales</li>
                            <li>List animals obtained illegally or unethically</li>
                            <li>Harass, threaten, or deceive other users</li>
                            <li>Violate any animal welfare laws or regulations</li>
                            <li>Upload malicious content or spam</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Copyright & Intellectual Property</h2>
                        <p className="leading-relaxed mb-4">
                            © 2024 OnlyPets. All rights reserved.
                        </p>
                        <h3 className="text-xl font-semibold text-white mb-3">Platform Ownership</h3>
                        <p className="leading-relaxed mb-4">
                            The OnlyPets platform, including its design, code, logos, and branding, is owned by OnlyPets and protected by copyright laws. Unauthorized reproduction or distribution is prohibited.
                        </p>

                        <h3 className="text-xl font-semibold text-white mb-3">User Content</h3>
                        <p className="leading-relaxed mb-4">
                            You retain ownership of photos and content you upload. By posting on OnlyPets, you grant us a non-exclusive license to display your content on our platform for the purpose of facilitating pet adoptions.
                        </p>
                        <p className="leading-relaxed">
                            You represent that you own or have permission to use all content you upload and that it does not violate any third-party rights.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Limitation of Liability</h2>
                        <p className="leading-relaxed mb-4">
                            <strong>OnlyPets is provided "as is" without warranties of any kind.</strong>
                        </p>
                        <p className="leading-relaxed mb-4">
                            We are not liable for:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li>Pet health, behavior, or suitability for adoption</li>
                            <li>Actions or omissions of platform users</li>
                            <li>Disputes between listers and adopters</li>
                            <li>Loss, injury, or damages arising from pet adoption</li>
                            <li>Inaccurate or fraudulent listings</li>
                            <li>Platform downtime or technical issues</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Indemnification</h2>
                        <p className="leading-relaxed">
                            You agree to indemnify and hold OnlyPets harmless from any claims, damages, or expenses arising from your use of the platform, your listings, or your violation of these Terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Content Removal</h2>
                        <p className="leading-relaxed">
                            We reserve the right to remove any content that violates these Terms, is fraudulent, harmful, or inappropriate, without prior notice.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Changes to Terms</h2>
                        <p className="leading-relaxed">
                            We may update these Terms from time to time. Continued use of the platform after changes constitutes acceptance of the new Terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Governing Law</h2>
                        <p className="leading-relaxed">
                            These Terms are governed by applicable local laws. Disputes will be resolved through binding arbitration or in appropriate courts.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
                        <p className="leading-relaxed">
                            For questions about these Terms, contact us through our Contact page or email legal@onlypets.com.
                        </p>
                        <p className="leading-relaxed mt-4">
                            Built with ❤️ by <a href="https://instagram.com/tryna_be_stray" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">4amthoughts</a>
                        </p>
                    </section>
                </div>
            </AnimatedWrapper>
        </div>
    );
};

export default TermsPage;
