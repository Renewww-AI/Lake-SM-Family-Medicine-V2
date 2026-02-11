
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, AlertCircle, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Primary Care',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-32 pb-24 bg-[#F3F6FB]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <p className="text-[#3B82F6] font-bold tracking-[0.2em] uppercase text-sm">Contact Us</p>
          <h1 className="text-4xl md:text-6xl font-bold text-[#1E3A8A]">Get in Touch</h1>
          <p className="text-slate-600 text-lg">We're here to help. Reach out to schedule an appointment or ask any questions.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Left Side: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl space-y-10 border border-slate-100">
              <h2 className="text-2xl font-bold text-[#1E3A8A]">Our Contact Details</h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#3B82F6] flex items-center justify-center shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E3A8A] text-lg mb-1">Our Location</h4>
                    <p className="text-slate-600">123 Medical Plaza Way,<br />San Marcos, CA 92078</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#3B82F6] flex items-center justify-center shrink-0">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E3A8A] text-lg mb-1">Phone Number</h4>
                    <p className="text-slate-600">(760) 555-0123</p>
                    <p className="text-slate-600">(760) 555-0124 (Fax)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#3B82F6] flex items-center justify-center shrink-0">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E3A8A] text-lg mb-1">Email Address</h4>
                    <p className="text-slate-600">info@lakesanmarcosfm.com</p>
                  </div>
                </div>
              </div>

              {/* Styled Hours Card */}
              <div className="bg-[#1E3A8A] rounded-3xl p-8 text-white">
                <h4 className="font-bold text-xl mb-6 flex items-center space-x-3">
                  <Clock className="text-[#3B82F6]" />
                  <span>Office Hours</span>
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <span className="opacity-70">Mon - Fri</span>
                    <span className="font-bold">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <span className="opacity-70">Saturday</span>
                    <span className="font-bold">9:00 AM - 3:30 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="opacity-70">Sunday</span>
                    <span className="font-bold">9:00 AM - 3:30 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-xl border border-slate-100 h-full">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <h2 className="text-3xl font-bold text-[#1E3A8A]">Request an Appointment</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Your Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(760) 000-0000"
                        className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Appointment Type</label>
                      <select 
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all appearance-none bg-no-repeat bg-[right_1.5rem_center] bg-[length:1em]"
                      >
                        <option>Primary Care</option>
                        <option>Annual Physical</option>
                        <option>Sports Physical</option>
                        <option>Geriatric Care</option>
                        <option>Immunization</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Message</label>
                    <textarea 
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please tell us a bit about why you are reaching out..."
                      className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all resize-none"
                    ></textarea>
                  </div>

                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-start space-x-4">
                    <AlertCircle className="text-[#3B82F6] mt-0.5 shrink-0" size={20} />
                    <p className="text-sm text-[#1E3A8A]">
                      <strong>HIPAA Disclosure:</strong> Please do not submit sensitive medical records or private health information (PHI) through this general contact form.
                    </p>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-5 bg-[#3B82F6] text-white font-bold text-xl rounded-2xl hover:bg-blue-600 transform hover:-translate-y-1 transition-all shadow-lg flex items-center justify-center space-x-3"
                  >
                    <span>Send Request</span>
                    <Send size={24} />
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-in zoom-in duration-500">
                  <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle size={64} />
                  </div>
                  <h2 className="text-3xl font-bold text-[#1E3A8A]">Request Received!</h2>
                  <p className="text-slate-600 text-lg max-w-sm">
                    Thank you, {formData.name}. We've received your request and our staff will contact you within 24 hours to confirm your appointment.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="px-8 py-3 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-all"
                  >
                    Send Another Request
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Map Placeholder Section */}
        <div className="mt-24 max-w-6xl mx-auto rounded-[3rem] overflow-hidden shadow-2xl h-[400px] border-[10px] border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13374.33120610344!2d-117.2033668!3d33.125135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc7368d1976097%3A0xe5452f144d189196!2sLake%20San%20Marcos%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
