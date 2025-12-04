import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import Community from './components/Community';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-solana-green selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Marquee Section */}
        <div className="bg-solana-green py-3 overflow-hidden border-y-4 border-black relative z-20">
          <div className="animate-marquee whitespace-nowrap flex gap-8 text-black font-black font-display text-xl uppercase tracking-widest">
             {[...Array(10)].map((_, i) => (
                <span key={i} className="flex items-center gap-8">
                   <span>36,000 Miles</span>
                   <span>•</span>
                   <span>No Transport</span>
                   <span>•</span>
                   <span>Since 1998</span>
                   <span>•</span>
                </span>
             ))}
          </div>
        </div>

        <Community />
        <Story />
        <Gallery />
      </main>

      <Footer />
    </div>
  );
}

export default App;