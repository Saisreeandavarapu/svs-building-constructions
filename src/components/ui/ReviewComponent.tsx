import { motion } from 'framer-motion';
import { Star, StarHalf } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function ReviewComponent() {
  const reviews = [
    { name: "Bunny Bunny", review: "They give strong foundation as well.", rating: 5 },
    { name: "Sai ram Banugondi", review: "Good work and work done in time", rating: 5 },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        <SectionHeading subtitle="Testimonials" title="What Our Clients Say" centered />
        
        <div className="flex flex-col items-center mb-12">
           <div className="text-5xl font-extrabold text-brand-navy mb-2">4.8</div>
           <div className="flex items-center gap-1 text-brand-gold mb-2">
             <Star fill="currentColor" />
             <Star fill="currentColor" />
             <Star fill="currentColor" />
             <Star fill="currentColor" />
             <StarHalf fill="currentColor" />
           </div>
           <div className="text-gray-500 font-medium">Based on 5 reviews on Google</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 border border-gray-100 p-8 rounded-sm shadow-sm"
            >
              <div className="flex items-center gap-1 text-brand-gold mb-4">
                {[...Array(r.rating)].map((_, idx) => <Star key={idx} fill="currentColor" size={16} />)}
              </div>
              <p className="text-gray-600 italic mb-6">"{r.review}"</p>
              <div className="font-bold text-brand-navy">- {r.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
