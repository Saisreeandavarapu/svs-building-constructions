import { Building2, Layers, HardHat, Ruler, PaintBucket } from 'lucide-react';
import { motion } from 'framer-motion';

const detailedServices = [
  {
    title: 'Commercial Construction',
    desc: 'We specialize in state-of-the-art office buildings, corporate headquarters, and retail spaces designed for business growth.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80',
    icon: <Building2 className="w-8 h-8" />,
  },
  {
    title: 'Residential Masterpieces',
    desc: 'From luxury villas to modern apartments, we build homes that reflect your personality while ensuring structural integrity and Vastu compliance.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    icon: <span className="text-2xl">🏠</span>,
  },
  {
    title: 'Infrastructure Development',
    desc: 'Our expertise extends to heavy civil projects, including bridges, roads, and large-scale industrial frameworks.',
    image: 'https://images.unsplash.com/photo-1590725121839-892b458a74fe?auto=format&fit=crop&w=800&q=80',
    icon: <Layers className="w-8 h-8" />,
  },
  {
    title: 'Renovation & Restoration',
    desc: 'Breathing new life into old structures. We handle everything from heritage building restoration to modern office remodeling.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    icon: <HardHat className="w-8 h-8" />,
  },
  {
    title: 'Interior Design Execution',
    desc: 'We bridge the gap between architecture and interior design, providing seamless execution of premium interiors and finishes.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    icon: <PaintBucket className="w-8 h-8" />,
  },
  {
    title: 'Urban Planning & Consultancy',
    desc: 'Strategic planning and feasibility studies to ensure your project stands on a foundation of sound data and visionary design.',
    image: 'https://images.unsplash.com/photo-1503387762-592dc58ef45b?auto=format&fit=crop&w=800&q=80',
    icon: <Ruler className="w-8 h-8" />,
  },
];

export default function Services() {
  return (
    <div className="bg-white">
      {/* HEADER PAGE SECTION */}
      <div className="bg-brand-navy pt-40 pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-6"
          >
            Our <span className="text-brand-gold">Expertise</span>
          </motion.h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            Delivering high-end construction solutions with a focus on innovation, quality, and timeless architecture.
          </p>
        </div>
      </div>

      {/* DETAILED SERVICES GRID */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">

          <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12 md:pb-0 snap-x snap-mandatory scrollbar-hide">
            {detailedServices.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden aspect-[4/5] flex flex-col justify-end p-8 bg-brand-navy rounded-sm shadow-xl cursor-pointer shrink-0 w-[85vw] sm:w-[400px] md:w-auto snap-center"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-30 transition-opacity duration-500 scale-100 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-80"></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-brand-gold text-brand-navy rounded-full flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    {service.icon}
                  </div>

                  <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-brand-gold transition-colors">
                    {service.title}
                  </h3>

                  <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-all duration-500 ease-in-out">
                    <p className="text-gray-300 text-sm leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    <button className="text-brand-gold font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                      Inquire Now <span>→</span>
                    </button>
                  </div>

                  {/* Accent Line */}
                  <div className="w-10 h-1 bg-brand-gold mt-4 group-hover:w-full transition-all duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - CTA */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-gray border-y border-gray-200 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy mb-6 sm:mb-8 leading-tight">
            Ready to start your <span className="text-brand-gold">Masterpiece</span>?
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-12 text-base sm:text-lg">
            Consult with our experts today for a personalized construction plan tailored to your budget and vision.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">

            <a
              href="/contact"
              className="w-full sm:w-auto bg-brand-navy text-white px-8 sm:px-10 py-3 sm:py-4 font-bold rounded-sm hover:bg-brand-gold hover:text-brand-navy transition-all shadow-xl text-sm sm:text-base"
            >
              Get Quote
            </a>

            <a
              href="tel:+919100123163"
              className="w-full sm:w-auto border-2 border-brand-navy text-brand-navy px-8 sm:px-10 py-3 sm:py-4 font-bold rounded-sm hover:bg-brand-navy hover:text-white transition-all shadow-md text-sm sm:text-base"
            >
              Call Us
            </a>

          </div>
        </div>
      </section>
    </div>
  );
}
