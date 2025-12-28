import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Sun, Moon, PawPrint } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();



  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-2xl font-semibold transition-colors duration-300 block text-center py-3 ${isActive ? 'text-white brand-gradient-text' : 'text-gray-300 hover:text-white'
    }`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <nav className="container mx-auto px-6 py-3 mt-4 border border-white/10 rounded-full header-blur bg-gray-900/40">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
              <PawPrint className="text-[#3B82F6] h-8 w-8" />
              <span className="text-xl font-bold text-white">OnlyPets</span>
            </Link>
            <div className="hidden md:flex items-center gap-8 px-4">
              <NavLink to="/" className={navLinkClass}>Home</NavLink>
              <NavLink to="/adopt" className={navLinkClass}>Adopt</NavLink>
              <NavLink to="/pet-care-faq" className={navLinkClass}>FAQ</NavLink>
              <NavLink to="/privacy" className={navLinkClass}>Privacy</NavLink>
              <NavLink to="/donate" className={navLinkClass}>Donate</NavLink>
              <NavLink to="/about" className={navLinkClass}>About</NavLink>
              <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-blue-400" />}
              </button>
              <Link
                to="/list-pet"
                className="hidden md:block px-5 py-2 text-sm font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300"
              >
                List Your Pet
              </Link>
              <button onClick={() => setIsMenuOpen(true)} className="md:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors ml-1">
                <Menu size={24} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 brand-bg transition-opacity duration-300 md:hidden ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        <div className="container mx-auto px-6 py-3 mt-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
            <PawPrint className="text-[#3B82F6] h-8 w-8" />
            <span className="text-xl font-bold text-white">OnlyPets</span>
          </Link>
          <button onClick={closeMenu} className="p-2 text-white">
            <X size={28} />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)]">
          <nav className="flex flex-col gap-4">
            <NavLink to="/" className={mobileNavLinkClass} onClick={closeMenu}>Home</NavLink>
            <NavLink to="/adopt" className={mobileNavLinkClass} onClick={closeMenu}>Adopt</NavLink>
            <NavLink to="/pet-care-faq" className={mobileNavLinkClass} onClick={closeMenu}>FAQ</NavLink>
            <NavLink to="/donate" className={mobileNavLinkClass} onClick={closeMenu}>Donate</NavLink>
            <NavLink to="/about" className={mobileNavLinkClass} onClick={closeMenu}>About</NavLink>
            <NavLink to="/contact" className={mobileNavLinkClass} onClick={closeMenu}>Contact</NavLink>
          </nav>
          <Link
            to="/list-pet"
            onClick={closeMenu}
            className="mt-12 px-8 py-4 text-lg font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300"
          >
            List Your Pet
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;