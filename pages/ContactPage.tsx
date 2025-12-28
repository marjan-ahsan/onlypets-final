import React, { useRef } from 'react';
import AnimatedWrapper from '../components/AnimatedWrapper';
import { Mail, Instagram } from 'lucide-react';
import useMousePosition from '../hooks/useMousePosition';

const ContactButton: React.FC<{ icon: React.ReactNode, title: string, detail: string, href: string }> = ({ icon, title, detail, href }) => {
  const isExternal = href.startsWith('http');
  const linkProps = isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  
  return (
    <a href={href} {...linkProps} className="perspective-btn brand-card p-8 rounded-2xl border border-white/10 flex flex-col items-center text-center group transition-all duration-300 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/50 relative z-10">
      <div className="p-4 rounded-full brand-gradient-bg text-white mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-blue-300 font-medium group-hover:underline">{detail}</p>
    </a>
  );
};

const ContactPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { x, y } = useMousePosition();
  
  const mouseX = x;
  const mouseY = y;
  
  let containerX = 0;
  let containerY = 0;
  if(containerRef.current) {
    const rect = containerRef.current.getBoundingClientRect();
    containerX = mouseX - rect.left;
    containerY = mouseY - rect.top;
  }

  return (
    <div ref={containerRef} className="pt-32 relative overflow-hidden">
       <div 
          className="absolute inset-0 z-0 opacity-40 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at ${containerX}px ${containerY}px, rgba(59, 130, 246, 0.15), transparent 80%)`
          }}
        />
      <AnimatedWrapper className="container mx-auto px-6">
        <div className="text-center mb-16 relative z-10">
          <h1 className="text-5xl font-bold text-white">Get In Touch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-gray-400">Have questions about adoption, listing a pet, or just want to say hello? We'd love to hear from you.</p>
        </div>

        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
            <ContactButton icon={<Mail size={28} />} title="Email Us" detail="onlypets.help.24.7@gmail.com" href="mailto:onlypets.help.24.7@gmail.com" />
            <ContactButton icon={<Instagram size={28} />} title="Instagram" detail="@thisisusgroup" href="https://www.instagram.com/thisisusgroup" />
        </div>
      </AnimatedWrapper>
    </div>
  );
};

export default ContactPage;
