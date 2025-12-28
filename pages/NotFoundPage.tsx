import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useMousePosition from '../hooks/useMousePosition';
import { PawPrint } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  const { x, y } = useMousePosition();
  const eyeLeftRef = useRef<HTMLDivElement>(null);
  const eyeRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveEye = (eyeRef: React.RefObject<HTMLDivElement>) => {
      if (!eyeRef.current) return;
      const eye = eyeRef.current;
      const { left, top, width, height } = eye.getBoundingClientRect();
      const eyeCenterX = left + width / 2;
      const eyeCenterY = top + height / 2;
      const deltaX = x - eyeCenterX;
      const deltaY = y - eyeCenterY;
      const angle = Math.atan2(deltaY, deltaX);
      const distance = Math.min(width / 4, Math.hypot(deltaX, deltaY) * 0.1);
      const pupilX = Math.cos(angle) * distance;
      const pupilY = Math.sin(angle) * distance;
      
      const pupil = eye.querySelector('.pupil') as HTMLDivElement;
      if (pupil) {
        pupil.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
      }
    };

    moveEye(eyeLeftRef);
    moveEye(eyeRightRef);

  }, [x, y]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
        <div className="relative mb-8">
            <PawPrint className="w-48 h-48 text-blue-500/20" />
            {/* Eyes */}
            <div className="absolute inset-0 flex items-center justify-center gap-10">
                <div ref={eyeLeftRef} className="eye w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-gray-800">
                    <div className="pupil w-6 h-6 bg-gray-800 rounded-full transition-transform duration-75 ease-out"></div>
                </div>
                <div ref={eyeRightRef} className="eye w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-gray-800">
                    <div className="pupil w-6 h-6 bg-gray-800 rounded-full transition-transform duration-75 ease-out"></div>
                </div>
            </div>
        </div>
        <h1 className="text-6xl font-extrabold text-white">404</h1>
        <p className="text-2xl font-semibold text-gray-300 mt-2">Oh no, this page is lost!</p>
        <p className="text-gray-400 mt-4 max-w-sm">Looks like the page you're looking for has gone for a walk. Let's get you back home.</p>
        <Link to="/" className="mt-8 px-8 py-3 font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300">
            Go to Homepage
        </Link>
    </div>
  );
};

export default NotFoundPage;
