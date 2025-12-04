import React from 'react';

const phases = [
  {
    title: "Phase 1: The Departure",
    items: [
      "Website Launch",
      "Social Media Setup",
      "Community Building",
      "Fair Launch on Pump.fun/Raydium"
    ],
    image: "https://picsum.photos/id/10/400/300"
  },
  {
    title: "Phase 2: The Bering Strait",
    items: [
      "CoinGecko Listing",
      "CoinMarketCap Listing",
      "1,000 Holders",
      "Global Marketing Campaign"
    ],
    image: "https://picsum.photos/id/1066/400/300"
  },
  {
    title: "Phase 3: The Homecoming",
    items: [
      "CEX Listings",
      "10,000 Holders",
      "Merch Store (Hiking Gear)",
      "Charity Donation to Explorer Funds"
    ],
    image: "https://picsum.photos/id/1043/400/300"
  }
];

const Roadmap: React.FC = () => {
  return (
    <section id="roadmap" className="py-24 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black font-display mb-4">THE ROADMAP</h2>
          <p className="text-xl text-gray-400">
            A step-by-step guide to global domination.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {phases.map((phase, index) => (
            <div key={index} className="group relative bg-black border border-white/10 rounded-2xl overflow-hidden hover:border-solana-green/50 transition-all duration-300 hover:-translate-y-2">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={phase.image} 
                  alt={phase.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-solana-purple text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                    Step {index + 1}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-6 font-display">{phase.title}</h3>
                <ul className="space-y-3">
                  {phase.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-gray-400 group-hover:text-gray-300 transition-colors">
                      <span className="mr-2 text-solana-green">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;