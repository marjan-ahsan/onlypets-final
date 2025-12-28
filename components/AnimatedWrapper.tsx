import React from 'react';

interface AnimatedWrapperProps {
  children: React.ReactNode;
  className?: string;
}

const AnimatedWrapper: React.FC<AnimatedWrapperProps> = ({ children, className = '' }) => {
  return (
    <div className={`fade-in-up ${className}`} style={{ animationDelay: '0.2s' }}>
      {children}
    </div>
  );
};

export default AnimatedWrapper;
