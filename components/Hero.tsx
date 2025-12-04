import React, { useState } from 'react';
import { Copy, Check, MapPin, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const ca = "ESYkPaTgK6HJyJMSDBnYs2gWN2g5M7yvRt23vAaPpump";

  const handleCopy = () => {
    navigator.clipboard.writeText(ca);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" 
          alt="Karl Bushby walking landscape" 
          className="w-full h-full object-cover opacity-50 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Circular Profile Image */}
        <div className="mb-8 flex justify-center">
            <div className="relative">
                <div className="absolute inset-0 rounded-full bg-solana-green blur-lg opacity-50"></div>
                <img 
                    src="https://img.etimg.com/thumb/width-1200,height-1200,imgsize-53970,resizemode-75,msid-121914274/magazines/panache/who-is-karl-bushby-meet-the-man-walking-around-the-world-for-27-years-without-taking-a-ride.jpg" 
                    alt="Karl Bushby" 
                    className="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-solana-green object-cover relative z-10 shadow-2xl"
                />
            </div>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-in-up hover:bg-white/20 transition-colors cursor-pointer">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-sm font-medium tracking-wide uppercase text-gray-300">Live Status: Somewhere in Europe</span>
        </div>

        <h1 className="text-4xl md:text-7xl font-black font-display mb-6 leading-tight tracking-tight uppercase">
          27 Years <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-gray-100">Around the World</span>
        </h1>

        <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
          <span className="text-solana-green font-bold">36,000 Miles.</span> 
          <span className="mx-2">•</span>
          <span className="text-solana-purple font-bold">27 Years.</span>
          <span className="mx-2">•</span>
          <span className="text-white font-bold">1 Man.</span>
          <br />
          Karl Bushby is proving that slow and steady wins the race. 
          The ultimate Proof of Work.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16" id="ca">
          <div className="flex items-center bg-black/40 border border-white/10 rounded-xl p-2 pl-4 max-w-md w-full backdrop-blur-xl shadow-xl hover:border-solana-green/50 transition-colors">
            <code className="text-solana-green font-mono text-sm md:text-base truncate flex-1 mr-4">
              {ca}
            </code>
            <button 
              onClick={handleCopy}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white"
            >
              {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
            </button>
          </div>
          <button className="w-full md:w-auto px-8 py-4 bg-white text-black font-black text-lg rounded-xl transition-all transform hover:scale-105 hover:bg-gray-200 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            BUY $KARL <ArrowRight size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center max-w-4xl mx-auto">
            {[
                { label: "Started", val: "1998" },
                { label: "Miles Walked", val: "36k+" },
                { label: "Transport", val: "ZERO" },
                { label: "ETA Hull", val: "2026" }
            ].map((stat, i) => (
                <div key={i} className="bg-black/40 border border-white/10 p-6 rounded-2xl backdrop-blur-sm hover:bg-white/5 transition-colors group">
                    <div className="text-3xl font-bold font-display text-white group-hover:text-solana-green transition-colors">{stat.val}</div>
                    <div className="text-xs uppercase tracking-widest text-gray-500 mt-2 font-bold">{stat.label}</div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;