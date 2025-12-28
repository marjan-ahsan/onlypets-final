import React from 'react';
import { PawPrint, Twitter, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="brand-card border-t border-white/10 mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <PawPrint className="text-[#3B82F6] h-8 w-8" />
              <span className="text-xl font-bold text-white">OnlyPets</span>
            </Link>
            <p className="text-gray-400 text-sm">Find your fur-ever friend and change a life today. Connecting loving homes with pets in need.</p>
            <div className="flex mt-4 space-x-4">
              <a href="#" className="text-gray-400 hover:text-white"><Twitter size={20} /></a>
              <a href="https://www.instagram.com/thisisusgroup" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Facebook size={20} /></a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/adopt" className="text-gray-400 hover:text-white text-sm">Adopt a Pet</Link></li>
              <li><Link to="/list-pet" className="text-gray-400 hover:text-white text-sm">List a Pet</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white text-sm">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white text-sm">Contact Us</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Success Stories</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/pet-care-faq" className="text-gray-400 hover:text-white text-sm">Pet Care FAQ</Link></li>
              <li><Link to="/pet-care-guide" className="text-gray-400 hover:text-white text-sm">Pet Care Guide</Link></li>
              <li><Link to="/safety" className="text-gray-400 hover:text-white text-sm">Safety Center</Link></li>
              <li>
                <Link to="/volunteer" className="text-gray-400 hover:text-white text-sm inline-flex items-center gap-2">
                  Volunteer
                  <span className="text-xs px-2 py-0.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full">Coming Soon</span>
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-gray-400 hover:text-white text-sm inline-flex items-center gap-2">
                  Donate
                  <span className="text-xs px-2 py-0.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full">Coming Soon</span>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link to="/privacy" className="text-gray-400 hover:text-white text-sm">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-white text-sm">Terms of Service</Link></li>
              <li><Link to="/safety" className="text-gray-400 hover:text-white text-sm">Safety Center</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">Get updates on new pets and success stories.</p>
            <form className="flex">
              <input type="email" placeholder="Your Email" className="w-full bg-[#0D1117] border border-white/20 rounded-l-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6]" />
              <button className="brand-gradient-bg text-white font-semibold px-4 py-2 rounded-r-md text-sm">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} OnlyPets. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">
            Built with <span className="text-red-500">❤️</span> by <a href="https://www.instagram.com/thisisusgroup" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">This Is Us</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;