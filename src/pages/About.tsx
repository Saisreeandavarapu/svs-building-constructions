import SectionHeading from '../components/ui/SectionHeading';
import aboutImg from '../assets/about_img.png';
import { Target, Users, Shield, Award, MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const steps = [
    { title: 'Planning & Analysis', desc: 'Detailed site evaluation and feasibility study to ensure the project goals are attainable and cost-effective.', num: '01' },
    { title: 'Architectural Design', desc: 'Crafting modern, Vastu-compliant designs that blend functionality with aesthetic excellence.', num: '02' },
    { title: 'Project Execution', desc: 'Our skilled craftsmen and engineers bring the vision to life with precision and high-grade materials.', num: '03' },
    { title: 'Final Handover', desc: 'Thorough quality checks and finishing touches to ensure your masterpiece is delivered on time.', num: '04' },
  ];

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
            Building Your <span className="text-brand-gold">Legacy</span>
          </motion.h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            SVS Building Construction is a premier custom home building and infrastructure company serving Hyderabad since 1999.
          </p>
        </div>
      </div>

      {/* CORE IDENTITY SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <SectionHeading subtitle="Who We Are" title="Crafting Spaces That Define You" />
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded on the principles of trust and excellence, SVS Building Construction has been at the forefront of the construction industry in Hyderabad for over 25 years. We specialize in custom homes, commercial complexes, and renovation projects.
              </p>
              <p className="text-gray-600 mb-10 leading-relaxed">
                Our approach is rooted in meticulous planning, Vastu compliance, and on-time completion. Whether you are building your first home or a landmark commercial project, we bring the same level of passion and precision to every square inch.
              </p>

              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="border-l-4 border-brand-gold pl-6">
                  <div className="text-4xl font-extrabold text-brand-navy mb-1">500+</div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Projects Delivered</div>
                </div>
                <div className="border-l-4 border-brand-gold pl-6">
                  <div className="text-4xl font-extrabold text-brand-navy mb-1">25+</div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Years of Trust</div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="relative rounded-lg overflow-hidden group shadow-2xl">
                <img 
                  src={aboutImg} 
                  alt="SVS Project Delivery" 
                  className="w-full h-auto object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -top-6 -right-6 bg-brand-gold p-6 rounded-sm shadow-xl hidden md:block">
                <div className="text-brand-navy font-black text-xl italic uppercase font-serif tracking-tighter">Premium Quality</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROCESS SECTION */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading subtitle="The SVS Way" title="Our Proven Construction Process" centered />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 group hover:-translate-y-2 transition-all duration-300 shadow-sm border border-gray-100 relative overflow-hidden"
              >
                <div className="text-5xl font-black text-gray-100 absolute -top-4 -right-2 transform group-hover:text-brand-gold/10 transition-colors duration-500">
                  {step.num}
                </div>
                <h3 className="text-xl font-extrabold text-brand-navy mb-4 relative z-10 group-hover:text-brand-gold transition-colors">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed relative z-10">
                  {step.desc}
                </p>
                <div className="w-10 h-1 bg-brand-gold mt-6 group-hover:w-full transition-all duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 bg-brand-navy text-white relative">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-4 inline-block">Our Foundation</span>
            <h2 className="text-4xl md:text-5xl font-extrabold">What Drives Us Forward</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Target className="w-10 h-10" />, title: 'Vision', desc: 'Building sustainable structures that inspire future generations.' },
              { icon: <Shield className="w-10 h-10" />, title: 'Integrity', desc: 'Honest practices and transparent costings for your peace of mind.' },
              { icon: <Users className="w-10 h-10" />, title: 'Dedication', desc: '24/7 support and on-site commitment till project handover.' },
              { icon: <Award className="w-10 h-10" />, title: 'Excellence', desc: 'Craftsmanship that exceeds international quality standards.' },
            ].map((val, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-10 rounded-sm hover:bg-white/10 transition-all group text-center"
              >
                <div className="inline-flex items-center justify-center mb-6 text-brand-gold transform group-hover:scale-110 transition-transform">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-gray-400 text-sm">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
