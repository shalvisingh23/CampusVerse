
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface NavbarProps {
  isAuthenticated?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isAuthenticated }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/dashboard' },
    { name: 'Skills', path: '/share-skill' },
    { name: 'Notes', path: '/notes' },
    { name: 'Ask', path: '/ask' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isLandingPage = isAuthenticated !== undefined ? !isAuthenticated : location.pathname === '/';

  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-[100] transition-all duration-300">
      <div className="flex items-center gap-8">
        <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter text-[#7C3AED] hover:opacity-80 transition-opacity">
          Campus<span className="text-[#1E3A8A]">Verse</span>
        </Link>

        {!isLandingPage && (
          <div className="hidden md:flex items-center gap-6 ml-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-widest transition-all duration-200 hover:text-[#7C3AED] ${
                  isActive(link.path) ? 'text-[#7C3AED]' : 'text-gray-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        {isLandingPage ? (
          <div className="flex items-center gap-3">
            <Link 
              to="/dashboard" 
              className="bg-[#7C3AED] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#6D28D9] shadow-lg shadow-purple-200 transition-all hover:-translate-y-0.5"
            >
              Get Started
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                placeholder="Search anonymously..." 
                className="bg-transparent border-none focus:outline-none text-sm ml-2 w-32 focus:w-48 transition-all text-gray-600"
              />
            </div>

            <Link 
              to="/profile"
              className="flex items-center gap-2 p-1 pl-3 bg-gray-50 border border-gray-100 rounded-full hover:bg-purple-50 hover:border-purple-200 group transition-all"
            >
              <span className="text-xs font-bold text-gray-500 uppercase hidden sm:block group-hover:text-[#7C3AED]">My Vault</span>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white ring-2 ring-white">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </Link>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        )}
      </div>

      {isMobileMenuOpen && !isLandingPage && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl md:hidden animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg font-bold p-3 rounded-xl transition-colors ${
                  isActive(link.path) ? 'bg-purple-50 text-[#7C3AED]' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-bold p-3 text-gray-500 hover:bg-gray-50 rounded-xl transition-colors"
            >
              My Vault
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
