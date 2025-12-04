import React from 'react';
import { MessageCircle, Heart, Share2, BadgeCheck } from 'lucide-react';

const testimonials = [
  {
    name: "Crypto Walker",
    handle: "@walk_to_earn",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    content: "Just read about the Bering Strait crossing. Absolute madness. This is the only meme coin with real grit backed by 27 years of effort.",
    likes: "4.2k",
    time: "2h"
  },
  {
    name: "Solana Maxi",
    handle: "@sol_gains",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
    content: "$KARL isn't just a coin, it's a lifestyle. If Karl can walk 36k miles, I can hodl through any dip. The Caspian swim was legendary. 💎🙌",
    likes: "1.8k",
    time: "5h"
  },
  {
    name: "Nomad Life",
    handle: "@world_traveler",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack",
    content: "The commitment to no transport is insane. Swimming the Caspian Sea dragging a raft? Bullish on human endurance. Bullish on $KARL.",
    likes: "3.5k",
    time: "1d"
  }
];

const Community: React.FC = () => {
  return (
    <section className="py-20 bg-zinc-950 border-b border-white/5 relative overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-solana-purple/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-solana-green/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black font-display mb-4 text-white">THE VILLAGE</h2>
            <p className="text-gray-400 text-lg">What the community is saying about the long walk.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-black/60 border border-white/10 p-6 rounded-2xl backdrop-blur-md hover:border-solana-green/30 transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-center gap-3 mb-4">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full border border-white/20 bg-zinc-800" />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-white text-sm">{t.name}</span>
                    <BadgeCheck size={14} className="text-solana-green" />
                  </div>
                  <div className="text-gray-500 text-xs">{t.handle}</div>
                </div>
                <div className="ml-auto text-gray-600 text-xs">{t.time}</div>
              </div>
              <p className="text-gray-200 text-sm leading-relaxed mb-6">
                {t.content}
              </p>
              <div className="flex items-center gap-6 text-gray-500 text-xs border-t border-white/5 pt-4 group-hover:border-white/10 transition-colors">
                <button className="flex items-center gap-1.5 hover:text-solana-green transition-colors"><MessageCircle size={14} /> <span>Reply</span></button>
                <button className="flex items-center gap-1.5 hover:text-red-500 transition-colors"><Heart size={14} /> <span>{t.likes}</span></button>
                <button className="flex items-center gap-1.5 hover:text-blue-400 transition-colors"><Share2 size={14} /> <span>Share</span></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Community;