import React, { useEffect, useRef } from 'react';
import { Dog, Cat, Rabbit, Bird, Rat } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxPets: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const pets = containerRef.current.querySelectorAll('.parallax-pet');

        pets.forEach((pet, index) => {
            const direction = index % 2 === 0 ? 1 : -1;
            const speed = 0.3 + (index * 0.15);

            // Horizontal scroll movement
            gsap.to(pet, {
                x: direction * 900,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: speed,
                },
            });

            // Continuous walking bobbing animation
            gsap.to(pet, {
                y: `+=${12 + index * 4}`,
                duration: 0.7 + (index * 0.15),
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            // Scaling for depth effect
            gsap.to(pet, {
                scale: 0.88 + (index * 0.06),
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top center',
                    end: 'bottom center',
                    scrub: 1,
                },
            });

            // Rotation for natural movement
            gsap.to(pet, {
                rotation: direction * (3 + index * 0.5),
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 2,
                },
            });

            // Opacity fade in/out
            gsap.to(pet, {
                opacity: 0.15 + (index * 0.05),
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'center center',
                    scrub: 1,
                },
            });
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    const pets = [
        { Icon: Dog, size: 52, opacity: 0.28, top: '12%', left: '-12%', delay: 0 },
        { Icon: Cat, size: 44, opacity: 0.32, top: '28%', left: '-6%', delay: 0.15 },
        { Icon: Rabbit, size: 48, opacity: 0.26, top: '35%', left: '-14%', delay: 0.2 },
        { Icon: Dog, size: 60, opacity: 0.24, top: '48%', left: '-18%', delay: 0.3 },
        { Icon: Bird, size: 40, opacity: 0.34, top: '60%', left: '-8%', delay: 0.4 },
        { Icon: Cat, size: 48, opacity: 0.3, top: '68%', left: '-10%', delay: 0.45 },
        { Icon: Rat, size: 38, opacity: 0.25, top: '85%', left: '-5%', delay: 0.5 },

        { Icon: Dog, size: 56, opacity: 0.26, top: '18%', left: '108%', delay: 0.08 },
        { Icon: Rabbit, size: 50, opacity: 0.29, top: '42%', left: '112%', delay: 0.18 },
        { Icon: Cat, size: 46, opacity: 0.29, top: '58%', left: '115%', delay: 0.22 },
        { Icon: Bird, size: 42, opacity: 0.31, top: '72%', left: '109%', delay: 0.32 },
        { Icon: Dog, size: 50, opacity: 0.27, top: '82%', left: '112%', delay: 0.36 },
        { Icon: Rat, size: 36, opacity: 0.24, top: '92%', left: '106%', delay: 0.45 },
    ];

    return (
        <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden z-10">
            {pets.map((pet, index) => (
                <div
                    key={index}
                    className="parallax-pet absolute"
                    style={{
                        top: pet.top,
                        left: pet.left,
                        opacity: pet.opacity,
                    }}
                >
                    <pet.Icon
                        size={pet.size}
                        className="text-blue-400 drop-shadow-lg"
                        style={{
                            filter: 'drop-shadow(0 6px 12px rgba(59, 130, 246, 0.35))',
                        }}
                    />
                </div>
            ))}
        </div>
    );
};

export default ParallaxPets;
