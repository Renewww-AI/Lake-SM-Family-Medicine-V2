
import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F2C6E] text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                 <span className="font-bold text-lg text-[#1E3A8A]">LS</span>
              </div>
              <span className="font-bold text-xl">Lake San Marcos FM</span>
            </Link>
            <p className="text-slate-300 leading-relaxed">
              Providing compassionate and comprehensive family healthcare in the heart of San Marcos, California. Your health is our priority.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#3B82F6] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#3B82F6] transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#3B82F6] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#3B82F6] transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-8">Quick Links</h3>
            <ul className="space-y-4 text-slate-300">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><a href="/#about" className="hover:text-white transition-colors">About Our Clinic</a></li>
              <li><a href="/#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="/#testimonials" className="hover:text-white transition-colors">Patient Stories</a></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-8">Our Expertise</h3>
            <ul className="space-y-4 text-slate-300">
              <li>Preventive Care</li>
              <li>Chronic Disease Care</li>
              <li>Pediatric Exams</li>
              <li>Senior Health</li>
              <li>Sports Medicine</li>
              <li>Vaccinations</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-8">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-slate-300">
                <MapPin className="text-[#3B82F6] mt-1 shrink-0" size={18} />
                <span>123 Medical Plaza Way,<br />San Marcos, CA 92078</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-300">
                <Phone className="text-[#3B82F6] shrink-0" size={18} />
                <span>(760) 555-0123</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-300">
                <Mail className="text-[#3B82F6] shrink-0" size={18} />
                <span>info@lakesanmarcosfm.com</span>
              </li>
              <li className="flex items-start space-x-3 text-slate-300">
                <Clock className="text-[#3B82F6] mt-1 shrink-0" size={18} />
                <div>
                  <p>Mon-Fri: 8am - 5pm</p>
                  <p>Sat-Sun: 9am - 3:30pm</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Lake San Marcos Family Medicine. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">HIPAA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
