import React from 'react';
import { Map, Anchor, ThermometerSnowflake, Compass, Footprints, Droplets, Flag } from 'lucide-react';

const Story: React.FC = () => {
  const chapters = [
    {
      year: "1998",
      title: "The Departure: Ushuaia",
      location: "Southern Tip of South America",
      desc: "At age 29, Karl Bushby left Ushuaia, Chile, with a single backpack and a massive goal: walk home to Hull, UK. He started walking north through South America, refusing all motorized transport. 36,000 miles lay ahead.",
      icon: <Footprints className="text-solana-green" size={28} />
    },
    {
      year: "2001",
      title: "The Darién Gap",
      location: "Colombia / Panama Border",
      desc: "The road ends here. The Gap is a lawless stretch of jungle controlled by cartels and nature. Karl hacked his way through the dense vegetation, swimming rivers and navigating swamps where no roads exist. Most people fly over it; Karl went through it.",
      icon: <Compass className="text-orange-500" size={28} />
    },
    {
      year: "2006",
      title: "The Frozen Bering Strait",
      location: "Alaska to Russia",
      desc: "A feat almost no human has achieved. Karl and companion Dimitri Kieffer crossed the frozen sea on foot. They dragged sleds over shifting ice floes and swam through open leads of freezing water. Upon reaching Russian soil, they were immediately detained for not entering at a correct checkpoint—because there wasn't one.",
      icon: <ThermometerSnowflake className="text-blue-400" size={28} />
    },
    {
      year: "2010 - 2023",
      title: "The Great Pause & The Visa Wars",
      location: "Russia / Mongolia / Kazakhstan",
      desc: "What slows a man who can walk across ice? Bureaucracy. Karl faced years of visa bans and border closures. He was forced to leave Russia and return repeatedly to the exact spot he stopped to resume the walk. He trekked through Siberia, Mongolia, Kazakhstan, and the Caucasus, waiting out the pandemic and political barriers.",
      icon: <Anchor className="text-gray-400" size={28} />
    },
    {
      year: "2024",
      title: "Swimming The Caspian Sea",
      location: "Kazakhstan to Azerbaijan",
      desc: "To keep his 'no transport' rule unbroken, Karl couldn't take a ferry across the Caspian Sea. In 2024, he spent 31 days swimming parts of it, dragging a supply raft behind him. Pure human power against the elements.",
      icon: <Droplets className="text-blue-600" size={28} />
    },
    {
      year: "2025 - 2026",
      title: "The Final Leg",
      location: "Europe to Hull, UK",
      desc: "Now in his late 50s, Karl is finally in Europe. He is closing in on home. If everything goes to plan, he will walk into his hometown of Hull in 2026, completing a 27-year continuous journey around the globe. The first person to circumnavigate the world entirely on foot.",
      icon: <Flag className="text-solana-purple" size={28} />
    }
  ];

  return (
    <section id="story" className="py-24 bg-black relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1 rounded-full border border-solana-green/30 bg-solana-green/10 text-solana-green mb-4 animate-pulse">
            LIVE: EUROPEAN LEG
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-display mb-6 text-white">
            THE GOLIATH EXPEDITION
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
            From the tip of South America to a swim across the Caspian Sea. <br/>
            <span className="text-white font-bold">36,000 miles. 27 years. 0 Motors.</span>
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-solana-green via-solana-purple to-transparent md:-translate-x-1/2 z-0"></div>

          <div className="space-y-16">
            {chapters.map((chapter, index) => (
              <div key={index} className={`flex flex-col md:flex-row gap-8 items-start relative z-10 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-black border-4 border-zinc-800 flex items-center justify-center z-20 shadow-[0_0_20px_rgba(0,0,0,1)]">
                  {chapter.icon}
                </div>

                {/* Content */}
                <div className={`pl-20 md:pl-0 w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                  <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl hover:border-solana-green/30 transition-colors backdrop-blur-sm">
                    <span className="text-4xl font-black font-display text-white/20 block mb-2">{chapter.year}</span>
                    <h3 className="text-2xl font-bold text-white mb-2">{chapter.title}</h3>
                    <div className={`flex items-center gap-2 text-solana-green text-sm uppercase tracking-widest font-bold mb-4 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                      <Map size={16} />
                      {chapter.location}
                    </div>
                    <p className="text-gray-400 leading-relaxed">
                      {chapter.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-center">
            <h3 className="text-3xl font-bold text-white mb-6">THE ULTIMATE DIAMOND LEGS</h3>
            <div className="grid grid-cols-3 gap-4 border border-white/10 rounded-2xl p-6 bg-white/5 backdrop-blur-md">
                <div>
                    <div className="text-2xl md:text-4xl font-black text-solana-green">29</div>
                    <div className="text-xs text-gray-500 uppercase mt-1">Start Age</div>
                </div>
                <div>
                    <div className="text-2xl md:text-4xl font-black text-white">50s</div>
                    <div className="text-xs text-gray-500 uppercase mt-1">Now</div>
                </div>
                <div>
                    <div className="text-2xl md:text-4xl font-black text-solana-purple">2026</div>
                    <div className="text-xs text-gray-500 uppercase mt-1">Finish</div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Story;