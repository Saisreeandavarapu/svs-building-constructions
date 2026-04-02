import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const reviews = [
  { name: 'Bunny Bunny', location: 'Hyderabad', review: 'They give strong foundation as well. Very satisfied with the quality of their work.', rating: 5 },
  { name: 'Sai ram Banugondi', location: 'Suchitra', review: 'Good work and work done in time. Highly professional team and great coordination.', rating: 5 },
  { name: 'Ravi Kumar', location: 'Almasguda', review: 'SVS built our house exactly as planned. Zero compromise on quality, timely delivery!', rating: 5 },
  { name: 'Priya Sharma', location: 'Hyderabad', review: 'Great attention to Vastu details. Our home feels both modern and traditionally aligned.', rating: 5 },
  { name: 'Suresh Reddy', location: 'Suchitra', review: 'Best construction company in the area. Transparent quotation and no hidden costs.', rating: 4 },
  { name: 'Anita Mehta', location: 'Kompally', review: 'They completed renovation of our old house on time and within budget. Loved the output!', rating: 5 },
  { name: 'Kiran Rao', location: 'Almasguda', review: 'Extremely hardworking crew. My dream home was delivered ahead of the deadline!', rating: 5 },
  { name: 'Deepa Nair', location: 'Hyderabad', review: 'Professional and friendly team. They walked us through every step of construction.', rating: 5 },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5 text-brand-gold">
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={14} fill="currentColor" />
      ))}
    </div>
  );
}

function ReviewCard({ r }: { r: typeof reviews[0] }) {
  return (
    <div className="min-w-[300px] md:min-w-[360px] bg-white rounded-lg border border-gray-100 shadow-md p-6 mx-4 flex-shrink-0">
      {/* Google G icon */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-navy to-blue-700 flex items-center justify-center text-white font-bold text-lg">
            {r.name.charAt(0)}
          </div>
          <div>
            <div className="font-bold text-brand-navy text-sm">{r.name}</div>
            <div className="text-xs text-gray-400">{r.location}</div>
          </div>
        </div>
        {/* Google icon */}
        <svg width="20" height="20" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.2l6.7-6.7C35.7 2.4 30.2 0 24 0 14.6 0 6.5 5.5 2.5 13.5l7.8 6C12.2 13.1 17.7 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17z"/>
          <path fill="#FBBC05" d="M10.3 28.5A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.1.8-4.5L2.5 13.5A23.5 23.5 0 0 0 0 24c0 3.7.9 7.3 2.5 10.5l7.8-6z"/>
          <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2.1 1.4-4.7 2.2-7.7 2.2-6.3 0-11.7-4.2-13.7-9.9l-7.8 6C6.5 42.5 14.6 48 24 48z"/>
        </svg>
      </div>
      <StarRow count={r.rating} />
      <p className="text-gray-600 text-sm mt-3 leading-relaxed italic">"{r.review}"</p>
    </div>
  );
}

export default function ReviewsScroller() {
  // Duplicate array for seamless infinite loop
  const doubled = [...reviews, ...reviews];

  return (
    <section className="py-24 bg-brand-gray overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 text-center mb-14">
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-8 h-0.5 bg-brand-gold" />
          <span className="text-brand-navy font-bold tracking-widest uppercase text-sm">Google Reviews</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-4">
          What Our <span className="text-brand-gold">Clients Say</span>
        </h2>
        {/* Overall rating */}
        <div className="inline-flex items-center gap-3 bg-white border border-gray-100 shadow px-6 py-3 rounded-full mt-2">
          <span className="text-3xl font-extrabold text-brand-navy">4.8</span>
          <div className="flex items-center gap-1 text-brand-gold">
            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
          </div>
          <span className="text-gray-500 text-sm">Based on Google Reviews</span>
        </div>
      </div>

      {/* Scrolling Track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-brand-gray to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-brand-gray to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex py-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 40,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {doubled.map((r, i) => (
            <ReviewCard key={i} r={r} />
          ))}
        </motion.div>
      </div>

      <div className="text-center mt-12">
        <button className="text-brand-navy font-bold text-sm tracking-widest uppercase border-b-2 border-brand-gold pb-1 hover:text-brand-gold hover:border-brand-navy transition-all">
          View All Google Reviews
        </button>
      </div>
    </section>
  );
}
