import React from 'react';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { Sparkles } from 'lucide-react';

const ComingSoonPage: React.FC<{ title: string }> = ({ title }) => {
    return (
        <div className="pt-32 pb-20">
            <AnimatedWrapper className="container mx-auto px-6">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="relative inline-block mb-8">
                        <Sparkles className="w-24 h-24 text-blue-400 animate-pulse" />
                        <div className="absolute inset-0 w-24 h-24 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
                    </div>
                    <h1 className="text-5xl font-bold text-white mb-6">{title}</h1>
                    <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full text-white font-semibold text-lg mb-8 animate-bounce">
                        Coming Soon
                    </div>
                    <p className="text-xl text-gray-300 mb-8">
                        We're working hard to bring you something amazing. Stay tuned!
                    </p>
                    <div className="brand-card p-8 rounded-xl border border-white/10">
                        <p className="text-gray-400">
                            This feature is currently under development. We'll notify you as soon as it's ready!
                        </p>
                    </div>
                </div>
            </AnimatedWrapper>
        </div>
    );
};

export default ComingSoonPage;
