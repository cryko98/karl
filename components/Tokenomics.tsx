import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Coins, Flame, Users, Briefcase } from 'lucide-react';

const data = [
  { name: 'Public Liquidity', value: 80, color: '#14F195' }, // Solana Green
  { name: 'Development', value: 10, color: '#9945FF' }, // Solana Purple
  { name: 'Marketing', value: 5, color: '#3B82F6' }, // Blue
  { name: 'Walker Fund', value: 5, color: '#F97316' }, // Orange
];

const Tokenomics: React.FC = () => {
  return (
    <section id="tokenomics" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black font-display mb-4">TOKENOMICS</h2>
          <p className="text-xl text-gray-400">
            Fair launch. No transport taxes. Pure walking power.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="h-[400px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={140}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                    <div className="text-3xl font-bold text-white">1B</div>
                    <div className="text-gray-500 text-sm">SUPPLY</div>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-solana-green/50 transition-colors">
              <Coins className="text-solana-green mb-4 h-8 w-8" />
              <h3 className="text-xl font-bold mb-2">80% Liquidity</h3>
              <p className="text-gray-400 text-sm">Locked forever. Just like Karl is locked into his journey.</p>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-solana-purple/50 transition-colors">
              <Flame className="text-solana-purple mb-4 h-8 w-8" />
              <h3 className="text-xl font-bold mb-2">LP Burned</h3>
              <p className="text-gray-400 text-sm">The keys have been thrown away, simpler than walking the Bering Strait.</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-blue-500/50 transition-colors">
              <Users className="text-blue-500 mb-4 h-8 w-8" />
              <h3 className="text-xl font-bold mb-2">Zero Tax</h3>
              <p className="text-gray-400 text-sm">0% Buy. 0% Sell. Complete freedom of movement.</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-orange-500/50 transition-colors">
              <Briefcase className="text-orange-500 mb-4 h-8 w-8" />
              <h3 className="text-xl font-bold mb-2">Mint Revoked</h3>
              <p className="text-gray-400 text-sm">No new tokens can be created. The supply is fixed.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;