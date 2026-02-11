
import React from 'react';
import { ArrowRight, Phone, ShieldCheck, Clock, CheckCircle2, Star } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, STATS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  // Helper to render icons from string name
  const renderIcon = (name: string, size = 24, className = "") => {
    const LucideIcon = (Icons as any)[name];
    if (!LucideIcon) return <ShieldCheck size={size} className={className} />;
    return <LucideIcon size={size} className={className} />;
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 bg-[#1E3A8A] text-white">
        {/* Lake San Marcos Aerial Background Image */}
        <div className="absolute inset-0 z-0 opacity-25">
          <img 
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2000" 
            alt="Lake San Marcos Aerial View"
            className="w-full h-full object-cover"
          />
          {/* Overlay to ensure smooth transition to solid blue and maintain contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A] via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1E3A8A]"></div>
        </div>

        {/* Background Decorative Blobs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] z-0"></div>
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[120px] z-0"></div>
        
        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-8 animate-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6]"></span>
              <span className="text-xs font-semibold tracking-wider uppercase text-blue-100">Family Medicine & Primary Care</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Trusted Primary Care
              </h1>
              {/* Highlight bar effect from screenshot */}
              <div className="w-full h-16 bg-blue-300/40 rounded-sm -mt-2 max-w-md"></div>
            </div>
            
            <p className="text-lg text-blue-50 max-w-xl leading-relaxed font-medium">
              We provide comprehensive medical care with a focus on personalized attention and modern technology to keep your family healthy and happy.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/contact" className="w-full sm:w-auto px-8 py-5 bg-[#3B82F6] rounded-xl font-bold text-lg hover:bg-blue-600 transition-all flex items-center justify-center space-x-2 group shadow-lg shadow-blue-500/20">
                <span>Book Appointment</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <a href="tel:7605550123" className="w-full sm:w-auto flex items-center bg-[#0F2C6E]/50 px-8 py-4 rounded-xl border border-white/10 hover:bg-[#0F2C6E] transition-colors backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-[#3B82F6]/20 flex items-center justify-center mr-4">
                  <Phone size={24} className="text-[#3B82F6]" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-blue-300 font-medium">Emergency Call</p>
                  <p className="font-bold text-lg">(760) 555-0123</p>
                </div>
              </a>
            </div>

            {/* Opening Hours Card (Matching Screenshot exactly) */}
            <div className="bg-white/95 backdrop-blur-md p-6 rounded-[2rem] text-slate-900 inline-block shadow-2xl mt-8 min-w-[320px] border border-white/20">
              <h3 className="text-lg font-bold mb-5 flex items-center space-x-3 text-[#1E3A8A]">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Clock size={18} className="text-[#3B82F6]" />
                </div>
                <span>Opening Hours</span>
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Monday - Friday</span>
                  <span className="font-bold text-[#1E3A8A] bg-blue-50 px-3 py-1 rounded-lg">8:00am - 5:00pm</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Saturday - Sunday</span>
                  <span className="font-bold text-[#1E3A8A] bg-blue-50 px-3 py-1 rounded-lg">9:00am - 3:30pm</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Doctor Image (Matching Screenshot placement) */}
          <div className="lg:col-span-6 relative">
             <div className="relative z-10 p-4">
                {/* Dotted Border from Screenshot */}
                <div className="absolute inset-0 border-2 border-dashed border-white/30 rounded-[3rem] -m-2"></div>
                
                <div className="rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] bg-blue-100 aspect-[4/5] flex items-end">
                  {/* Portrait of the doctor */}
                  <img 
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800&h=1000" 
                    alt="Dr. Specialist" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                
                {/* Decorative floating elements */}
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-blue-400/20 rounded-full blur-2xl"></div>
                <div className="absolute top-1/2 -right-12 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
             </div>
          </div>
        </div>

        {/* Curved Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg className="relative block w-full h-[80px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,103.87-6.14,137.53,37.15,218.3,73.73,73.39,33.22,125.79,2.83,184.4-23.73,63-28.56,128.84-26.05,191.8,2.73C1020.3,123.05,1118,103.71,1200,46.29V0Z" fill="#F3F6FB" transform="rotate(180 600 60)"></path>
          </svg>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-[#F3F6FB]">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-4">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800&h=600" 
                alt="Clinic Environment" 
                className="w-full h-full object-cover rounded-[2rem]"
              />
            </div>
            {/* Floating Overlay Card */}
            <div className="absolute -bottom-8 -right-8 glass-card p-6 rounded-3xl shadow-xl max-w-xs">
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-[#1E3A8A] flex items-center justify-center text-white shadow-lg shadow-blue-900/20">
                  <ShieldCheck size={28} />
                </div>
                <h4 className="font-bold text-[#1E3A8A] text-lg">Quality Healthcare</h4>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Dedicated to providing excellent care with human principles for all our patients.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-[#3B82F6] font-bold tracking-[0.2em] uppercase text-sm">About Us</p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] leading-tight">
                Our Practice Excellent Care, Humane Principles
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Since our founding, Lake San Marcos Family Medicine has been dedicated to providing the highest standard of healthcare. We combine professional expertise with a warm, human touch.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STATS.map((stat, idx) => (
                <div key={idx} className={`p-6 rounded-2xl shadow-sm transition-all hover:shadow-lg ${stat.color === 'bg-[#1E3A8A]' ? 'bg-[#1E3A8A] text-white' : 'bg-white text-slate-900'}`}>
                  <div className={`mb-4 w-10 h-10 rounded-xl flex items-center justify-center ${stat.color === 'bg-[#1E3A8A]' ? 'bg-white/10' : 'bg-blue-50 text-[#3B82F6]'}`}>
                    {renderIcon(stat.icon, 20)}
                  </div>
                  <h4 className="text-2xl font-bold mb-1">{stat.value}</h4>
                  <p className={`text-sm opacity-80 ${stat.color === 'bg-[#1E3A8A]' ? 'text-blue-100' : 'text-slate-500'}`}>{stat.label}</p>
                </div>
              ))}
            </div>

            <Link to="/contact" className="inline-flex items-center space-x-3 bg-[#3B82F6] text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20">
              <span>Learn More</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <p className="text-[#3B82F6] font-bold tracking-[0.2em] uppercase text-sm">What We Do</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E3A8A]">Comprehensive Care for Everyone</h2>
            <p className="text-slate-500 text-lg">We offer a wide range of services to cover all aspects of your family's health.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:border-transparent transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#3B82F6] flex items-center justify-center mb-8 group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors duration-300">
                  {renderIcon(service.icon, 32)}
                </div>
                <h3 className="text-2xl font-bold text-[#1E3A8A] mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-8">
                  {service.description}
                </p>
                <a href="#" className="flex items-center space-x-2 text-[#3B82F6] font-bold hover:space-x-4 transition-all">
                  <span>Learn More</span>
                  <ArrowRight size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-[#0F2C6E] text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <p className="text-[#3B82F6] font-bold tracking-[0.2em] uppercase text-sm">Why Choose Us</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Your Health is Our Top Priority</h2>
              <div className="space-y-8">
                {[
                  { title: 'Modern Facilities', desc: 'Our clinic is equipped with the latest diagnostic and therapeutic technology.' },
                  { title: 'Experienced Team', desc: 'Our doctors have over 20+ years of combined medical experience.' },
                  { title: 'Patient Centric', desc: 'We focus on building long-term relationships with every patient we serve.' }
                ].map((item, i) => (
                  <div key={i} className="flex space-x-6">
                    <div className="shrink-0 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-[#3B82F6]">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-300 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[3rem] overflow-hidden p-4 bg-white/5">
                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=600" alt="Happy Patient" className="w-full rounded-[2.5rem] shadow-2xl" />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#3B82F6] rounded-full flex flex-col items-center justify-center text-center p-4 transform rotate-12 shadow-xl">
                <p className="text-3xl font-bold leading-none">20+</p>
                <p className="text-xs uppercase font-bold">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-[#F3F6FB]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <p className="text-[#3B82F6] font-bold tracking-[0.2em] uppercase text-sm">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E3A8A]">What Our Patients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all relative">
                <div className="flex text-yellow-400 mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 text-lg italic leading-relaxed mb-8">"{t.content}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${t.id}`} alt={t.name} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E3A8A]">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative px-6">
        <div className="container mx-auto bg-medical-gradient rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">Schedule Your Appointment Today</h2>
            <p className="text-xl text-blue-100 opacity-90">
              Don't wait to prioritize your health. Our team is ready to provide you with the care you deserve.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Link to="/contact" className="w-full sm:w-auto px-10 py-5 bg-white text-[#1E3A8A] rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all flex items-center justify-center space-x-2">
                <span>Request Appointment</span>
                <ArrowRight size={20} />
              </Link>
              <a href="tel:7605550123" className="w-full sm:w-auto px-10 py-5 bg-[#3B82F6] text-white rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all">
                Call (760) 555-0123
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
