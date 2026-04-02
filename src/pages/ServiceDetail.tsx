import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesData } from '../data/services';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="bg-white min-h-screen">
      {/* HERO SECTION */}
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-navy/70 backdrop-blur-[2px]"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center justify-center w-20 h-20 bg-brand-gold text-brand-navy rounded-full shadow-2xl"
          >
            <service.icon size={48} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6"
          >
            {service.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Link
              to="/services"
              className="text-brand-gold hover:text-white transition-colors flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-sm"
            >
              <ArrowLeft size={18} /> Back to All Services
            </Link>
          </motion.div>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left Column: Description */}
            <div className="lg:w-2/3">
              <h2 className="text-3xl font-extrabold text-brand-navy mb-8 relative inline-block">
                Service Overview
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-brand-gold"></span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-10 whitespace-pre-line">
                {service.fullDesc}
              </p>

              {/* Service Highlights */}
              <div className="bg-brand-gray p-8 rounded-sm border-l-4 border-brand-gold shadow-lg">
                <h3 className="text-xl font-bold text-brand-navy mb-6">Key Specialities</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {service.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <CheckCircle2 className="text-brand-gold shrink-0 mt-1" size={20} />
                      <span className="text-brand-navy font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Sidebar / CTA */}
            <div className="lg:w-1/3">
              <div className="sticky top-32 space-y-8">
                <div className="bg-brand-navy p-10 text-white rounded-sm shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 -mr-16 -mt-16 rounded-full blur-3xl"></div>
                  <h3 className="text-2xl font-bold mb-6 relative z-10">Request a Consultation</h3>
                  <p className="text-gray-300 mb-8 relative z-10">
                    Tell us about your project requirements and our experts will get back to you with a personalized strategy.
                  </p>
                  <Button to="/contact" variant="primary" className="w-full justify-center">
                    Get Free Quote
                  </Button>
                </div>

                <div className="border border-gray-200 p-8 rounded-sm">
                  <h4 className="font-bold text-brand-navy mb-6 text-lg">Why SVS Construction?</h4>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                      25+ Years of Industry Expertise
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                      Vastu Compliant Design Execution
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                      On-Time Project Completion
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                      Quality-Driven Structural Integrity
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MINI GALLERY */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-4">Project <span className="text-brand-gold">Showcase</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Visual glimpses of our excellence in {service.title}.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.gallery.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl"
              >
                <img src={img} alt={`${service.title} showcase ${i}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-brand-navy/20 hover:bg-transparent transition-colors"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
