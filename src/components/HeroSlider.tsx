import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './ui/Button';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80';

const slides = [
  {
    url: 'https://images.unsplash.com/photo-1590725121839-892b458a74fe?auto=format&fit=crop&w=1920&q=80',
    tag: 'Custom Home Builders',
    heading: 'Build Your Dream Home With Us',
    sub: 'Custom home builder · Construction · Renovation · Planning · Vastu Plan',
  },
  {
    url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80',
    tag: 'On Time Completion',
    heading: 'Precision Engineered Construction Excellence',
    sub: 'We deliver quality structures that stand the test of time — on budget and on schedule.',
  },
  {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80',
    tag: 'Premium Renovations',
    heading: 'Transform Your Space Into A Dream',
    sub: 'Premium renovation and remodeling services tailored to your vision and lifestyle.',
  },
  {
    // ✅ FIXED IMAGE
    url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1920&q=80',
    tag: 'Vastu Compliant Designs',
    heading: 'Homes Designed With Purpose & Vastu',
    sub: 'Blending traditional Vastu principles with modern architecture for total harmony.',
  },
  {
    // ✅ FIXED IMAGE
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
    tag: 'Commercial Projects',
    heading: 'Powerful Infrastructure, Built To Last',
    sub: 'From residential to commercial — SVS Building Construction is your trusted partner.',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});

  // 🔥 Preload images
  useEffect(() => {
    slides.forEach((slide, index) => {
      const img = new Image();
      img.src = slide.url;
      img.onload = () =>
        setLoadedImages((prev) => ({ ...prev, [index]: true }));
      img.onerror = () =>
        setLoadedImages((prev) => ({ ...prev, [index]: false }));
    });
  }, []);

  // 🔁 Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const bgImage = loadedImages[current] === false ? FALLBACK_IMAGE : slides[current].url;

  return (
    <section className="relative h-screen overflow-hidden bg-brand-navy">
      {/* SLIDES */}
      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 via-brand-navy/60 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 h-full flex items-center">
        <div className="container mx-auto px-6 lg:px-12 relative h-[400px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current + '-text'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-x-6 lg:inset-x-0 max-w-3xl text-white"
            >
              {/* Tag */}
              <div className="inline-flex items-center gap-3 mb-4 md:mb-6 bg-brand-gold/20 backdrop-blur-sm px-4 py-2 rounded-full border border-brand-gold/40">
                <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
                <span className="uppercase tracking-widest text-xs md:text-sm font-bold text-brand-gold">
                  {slides[current].tag}
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-2xl md:text-3xl lg:text-5xl font-extrabold leading-tight mb-4 md:mb-6">
                {slides[current].heading.split(' ').map((word, i, arr) =>
                  i >= arr.length - 2 ? (
                    <span key={i} className="text-brand-gold">
                      {word}{' '}
                    </span>
                  ) : (
                    <span key={i}>{word} </span>
                  )
                )}
              </h1>

              {/* Subtext */}
              <p className="text-base md:text-lg lg:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
                {slides[current].sub}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button to="/contact" variant="primary">
                  Start Your Project
                </Button>
                <Button to="/about" variant="white">
                  Learn More
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 rounded-full ${i === current
              ? 'w-10 h-3 bg-brand-gold'
              : 'w-3 h-3 bg-white/40 hover:bg-white/70'
              }`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute bottom-10 right-12 z-20 text-white/60 text-sm font-mono hidden md:block">
        <span className="text-white font-bold text-lg">
          0{current + 1}
        </span>
        <span> / 0{slides.length}</span>
      </div>
    </section>
  );
} 