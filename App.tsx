
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen relative">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Mobile Sticky Bar */}
        <div className="md:hidden fixed bottom-0 left-0 w-full bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-[100] grid grid-cols-2 border-t">
          <a href="tel:7605550123" className="flex items-center justify-center py-4 bg-white text-[#1E3A8A] font-bold border-r">
            Call Now
          </a>
          <a href="/#/contact" className="flex items-center justify-center py-4 bg-[#3B82F6] text-white font-bold">
            Book Online
          </a>
        </div>
      </div>
    </Router>
  );
};

export default App;
