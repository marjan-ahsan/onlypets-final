import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon, PawPrint, Plus, Menu, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors duration-300 px-4 py-2 rounded-full ${isActive ? 'text-white bg-white/10' : 'text-gray-300 hover:text-white hover:bg-white/5'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-2xl font-semibold transition-colors duration-300 block text-center py-3 ${isActive ? 'text-white brand-gradient-text' : 'text-gray-300 hover:text-white'
    }`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
        <nav className="pointer-events-auto w-full max-w-6xl flex items-center justify-between gap-3 p-2 bg-[#0D1117]/80 backdrop-blur-md border border-white/10 rounded-full shadow-lg">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 px-2 md:px-4 shrink-0">
            <PawPrint className="text-[#3B82F6] h-5 w-5 md:h-6 md:w-6" />
            <span className="text-base md:text-lg font-bold text-white">OnlyPets</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-2 flex-1 justify-center">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/adopt" className={navLinkClass}>Adopt</NavLink>
            <NavLink to="/pet-care-faq" className={navLinkClass}>FAQ</NavLink>
            <NavLink to="/donate" className={navLinkClass}>Donate</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/10 transition-all duration-300"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-blue-400" />}
            </button>

            <Link
              to="/list-pet"
              className="hidden md:flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300"
            >
              <Plus size={16} />
              List Your Pet
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] brand-bg transition-opacity duration-300 md:hidden ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        <div className="container mx-auto px-6 py-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
            <PawPrint className="text-[#3B82F6] h-8 w-8" />
            <span className="text-xl font-bold text-white">OnlyPets</span>
          </Link>
          <button onClick={closeMenu} className="p-2 text-white">
            <X size={28} />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)]">
          <nav className="flex flex-col gap-6">
            <NavLink to="/" className={mobileNavLinkClass} onClick={closeMenu}>Home</NavLink>
            <NavLink to="/adopt" className={mobileNavLinkClass} onClick={closeMenu}>Adopt</NavLink>
            <NavLink to="/pet-care-faq" className={mobileNavLinkClass} onClick={closeMenu}>FAQ</NavLink>
            <NavLink to="/donate" className={mobileNavLinkClass} onClick={closeMenu}>Donate</NavLink>
            <NavLink to="/about" className={mobileNavLinkClass} onClick={closeMenu}>About</NavLink>
          </nav>
          <Link
            to="/list-pet"
            onClick={closeMenu}
            className="mt-12 px-8 py-4 text-lg font-semibold text-white brand-gradient-bg rounded-full hover:scale-105 hover:shadow-glow transition-all duration-300 flex items-center gap-2"
          >
            <Plus size={20} />
            List Your Pet
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;