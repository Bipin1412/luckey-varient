import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink, Sparkles, Award } from 'lucide-react';
import { storeInfo } from '../data/productsData';

const instagramPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    caption: "New stock alert! Lakmé & Maybelline bridal foundation ranges now available at flat wholesale rates. 💄✨",
    likes: "342",
    comments: "28"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80",
    caption: "Hydraulic salon chairs delivered to a new parlour in Satara! Heavy-duty chrome base with memory foam cushion. 💺💆‍♀️",
    likes: "518",
    comments: "45"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    caption: "Handcrafted Kundan Bridal Choker Set in store now! Perfect shine for festive & wedding makeup artists. 👑💎",
    likes: "612",
    comments: "54"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
    caption: "2-in-1 Facial Steamer & High Frequency machine setup. Essential equipment for every professional beautician. 🧖‍♀️✨",
    likes: "289",
    comments: "19"
  }
];

export default function InstagramSpotlight() {
  return (
    <section id="instagram" className="py-16 bg-[#120611] relative border-t border-[#e0a96d]/15">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-[#e89cae] text-xs font-bold uppercase tracking-widest font-subheading">
              <Instagram className="w-4 h-4 text-[#e1306c]" />
              INSTAGRAM SPOTLIGHT
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
              Follow Us <span className="gold-gradient-text">@lucky_varieties_beauty_mall</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4b5c2] mt-2">
              Catch daily new arrivals, parlour setup reels, discount alerts, and customer reviews on Instagram.
            </p>
          </div>

          <a
            href={storeInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-xs py-3 px-6 inline-flex items-center gap-2 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" />
            Follow Profile
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Instagram Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href={storeInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card overflow-hidden group border border-[#e0a96d]/20 relative block"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={post.image}
                  alt="Instagram post thumbnail"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Dark Hover Overlay with Stats */}
                <div className="absolute inset-0 bg-[#120710]/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center p-6 text-center">
                  <div className="flex items-center gap-6 text-white mb-4">
                    <span className="flex items-center gap-1.5 text-sm font-bold">
                      <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm font-bold">
                      <MessageCircle className="w-5 h-5 text-white" />
                      {post.comments}
                    </span>
                  </div>
                  <p className="text-xs text-[#f3e5ab] line-clamp-3 italic">
                    "{post.caption}"
                  </p>
                  <span className="text-[11px] font-bold text-[#e5b967] mt-4 uppercase tracking-wider underline">
                    View on Instagram →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
