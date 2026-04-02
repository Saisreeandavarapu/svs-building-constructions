import { motion } from 'framer-motion';
import Gallery from '../components/Gallery';

export default function GalleryPage() {
  return (
    <div className="bg-white">
      {/* HEADER */}
      <div className="bg-brand-navy pt-40 pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-6"
          >
            Our <span className="text-brand-gold">Gallery</span>
          </motion.h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            Explore our portfolio of completed projects — a testament to quality craftsmanship and architectural excellence.
          </p>
        </div>
      </div>

      {/* GALLERY COMPONENT */}
      <Gallery />
    </div>
  );
}
