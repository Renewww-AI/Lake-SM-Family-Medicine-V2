
import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/#about' },
    { name: 'Services', path: '/#services' },
    { name: 'Testimonials', path: '/#testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed w-full z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className={`hidden md:block bg-[#0F2C6E] text-white py-2 text-sm transition-transform duration-300 ${isScrolled ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-2">
              <Phone size={14} className="text-[#3B82F6]" />
              <span>(760) 555-0123</span>
            </span>
            <span className="flex items-center space-x-2">
              <Mail size={14} className="text-[#3B82F6]" />
              <span>info@lakesanmarcosfm.com</span>
            </span>
          </div>
          <div className="flex space-x-4">
            <span className="opacity-80">San Marcos, California</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isScrolled ? 'bg-[#1E3A8A]' : 'bg-white'}`}>
               <span className={`font-bold text-lg ${isScrolled ? 'text-white' : 'text-[#1E3A8A]'}`}>LS</span>
            </div>
            <span className={`font-bold text-xl tracking-tight hidden sm:block ${isScrolled ? 'text-[#1E3A8A]' : 'text-white'}`}>
              Lake San Marcos <span className="font-light">FM</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className={`font-medium transition-colors hover:text-[#3B82F6] ${isScrolled ? 'text-slate-700' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <Link 
              to="/contact" 
              className="bg-[#3B82F6] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-600 transition-all transform hover:-translate-y-0.5 flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight size={18} />
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-slate-800' : 'text-white'} size={28} />
            ) : (
              <Menu className={isScrolled ? 'text-slate-800' : 'text-white'} size={28} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-[60] flex flex-col p-8 pt-24 animate-in fade-in duration-300">
          <div className="space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-2xl font-bold text-[#1E3A8A] hover:text-[#3B82F6]"
              >
                {link.name}
              </a>
            ))}
            <Link 
              to="/contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full bg-[#3B82F6] text-white text-center py-4 rounded-xl font-bold text-lg"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
