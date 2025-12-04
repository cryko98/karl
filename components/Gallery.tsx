import React from 'react';

const images = [
  "https://img.etimg.com/thumb/width-1200,height-1200,imgsize-53970,resizemode-75,msid-121914274/magazines/panache/who-is-karl-bushby-meet-the-man-walking-around-the-world-for-27-years-without-taking-a-ride.jpg",
  "https://explorersweb.com/wp-content/uploads/2025/08/Captureonrgj-e1745831153663.jpg",
  "https://images.squarespace-cdn.com/content/v1/5eb0828c5ab0a73ac072de78/40aa40f2-41b8-4081-b5b4-0e688931087a/PAGE+1+PIC+Bushby+1+Using+the+winter+road.JPG",
  "https://i2-prod.mirror.co.uk/article35375198.ece/ALTERNATES/s615b/1_Screenshot-2025-06-11-at-120505.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU5h3cUx4tnGH3SNw9Wtm9SmOODp4Rbcc-bg&s",
  "https://www.mensjournal.com/.image/w_3840,q_auto:good,c_fill,ar_16:9/MTk2MTM2MzA3NjM2ODM5OTQx/mj-618_348_karl-bushbys-walk-around-the-world-waiting-in-melaque-mexico-2008-to-present.jpg",
  "https://discover.swns.com/wp-content/uploads/2025/06/brit-on-final-l-1382860-1024x768.jpg",
  "https://www.thesun.co.uk/wp-content/uploads/2025/11/ac-13_11-walking-comp_0cb6ea.jpg?quality=80&strip=all"
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black font-display mb-4 text-white">THE JOURNEY IN PIXELS</h2>
          <p className="text-xl text-gray-400">Snapshots from 27 years on the road.</p>
        </div>

        {/* Masonry Layout using CSS Columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((src, index) => (
            <div 
              key={index} 
              className="relative group overflow-hidden rounded-2xl border border-white/10 break-inside-avoid mb-4"
            >
              <div className="absolute inset-0 bg-solana-green/0 group-hover:bg-solana-green/20 transition-colors duration-500 z-10 mix-blend-overlay"></div>
              {/* h-auto allows the image to define the height, preventing cropping */}
              <img 
                src={src} 
                alt={`Journey moment ${index + 1}`} 
                className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-end p-6">
                <span className="text-white font-mono text-xs uppercase tracking-widest border-b border-solana-green pb-1">Archive Entry #{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;