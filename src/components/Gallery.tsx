import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react';

import img1 from '../assets/image copy.png';
import img2 from '../assets/image copy 2.png';
import img3 from '../assets/image copy 3.png';
import img4 from '../assets/image copy 4.png';
import img5 from '../assets/image copy 5.png';
import img6 from '../assets/image copy 6.png';
import img7 from '../assets/image copy 7.png';
import img8 from '../assets/image copy 8.png';

const galleryImages = [
  { url: img1, title: 'Luxury Villa Project' },
  { url: img2, title: 'Modern Office Complex' },
  { url: img3, title: 'Industrial Framework' },
  { url: img4, title: 'Heritage Restoration' },
  { url: img5, title: 'Interior Execution' },
  { url: img6, title: 'Urban Planning' },
  { url: img7, title: 'Bridge Construction' },
  { url: img8, title: 'Residential Skyline' },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const goPrev = () => setLightboxIndex((prev) => (prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null));
  const goNext = () => setLightboxIndex((prev) => (prev !== null ? (prev + 1) % galleryImages.length : null));

  return (
    <section className="py-24 bg-white overflow-hidden" id="gallery">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-brand-gold uppercase bg-brand-navy rounded-full"
          >
            Our Portfolio
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-6">
            Gallery of <span className="text-brand-gold">Excellence</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A visual journey through our most prestigious projects, showcasing our commitment to quality and architectural brilliance.
          </p>
        </div>

        {/* GALLERY GRID / SCROLLER */}
        <div className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 pb-8 lg:pb-0 snap-x snap-mandatory scrollbar-hide">
          {galleryImages.map((image, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => openLightbox(idx)}
              className="group relative min-w-[300px] h-[400px] lg:min-w-0 lg:h-[350px] overflow-hidden rounded-sm cursor-pointer snap-center"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-brand-navy/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm">
                <div className="w-12 h-12 bg-brand-gold text-brand-navy rounded-full flex items-center justify-center mb-4">
                  <Search size={20} />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">{image.title}</h3>
                <div className="w-10 h-0.5 bg-brand-gold"></div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* MOBILE SCROLL INDICATOR */}
        <div className="flex justify-center mt-8 lg:hidden">
          <div className="flex gap-2">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === 0 ? 'w-8 bg-brand-navy' : 'w-2 bg-gray-300'}`}></div>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-[110] w-12 h-12 bg-white/10 hover:bg-brand-gold hover:text-brand-navy text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
            >
              <X size={24} />
            </button>

            {/* Prev Button */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 md:left-8 z-[110] w-12 h-12 bg-white/10 hover:bg-brand-gold hover:text-brand-navy text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 md:right-8 z-[110] w-12 h-12 bg-white/10 hover:bg-brand-gold hover:text-brand-navy text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-[90vw] max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[lightboxIndex].url}
                alt={galleryImages[lightboxIndex].title}
                className="max-w-full max-h-[80vh] object-contain rounded-sm shadow-2xl"
              />
              <div className="text-center mt-4">
                <h3 className="text-white font-bold text-xl">{galleryImages[lightboxIndex].title}</h3>
                <p className="text-gray-400 text-sm mt-1">{lightboxIndex + 1} / {galleryImages.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
