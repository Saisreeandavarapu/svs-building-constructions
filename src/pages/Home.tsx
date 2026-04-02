import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import HeroSlider from '../components/HeroSlider';
import ReviewsScroller from '../components/ui/ReviewsScroller';
import ScrollingText from '../components/ui/ScrollingText';
import aboutImg from '../assets/about_img.png';
import { CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Residential Construction',
    desc: 'We build custom homes tailored to your vision, lifestyle, and Vastu requirements. From planning to handover, we ensure quality at every step.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    icon: '🏠',
  },
  {
    title: 'Commercial Construction',
    desc: 'State-of-the-art commercial spaces including offices, showrooms, and complexes — built for performance, durability, and modern aesthetics.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80',
    icon: '🏢',
  },
  {
    title: 'Renovation & Remodeling',
    desc: 'Transform your existing space with our premium renovation services. We upgrade structures, interiors, and exteriors to modern standards.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    icon: '🔨',
  },
  {
    title: 'Project Management',
    desc: 'End-to-end project management ensuring smooth execution, on-time delivery, cost control, and full transparency throughout the build.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    icon: '📋',
  },
  {
    title: 'Vastu Planning',
    desc: 'Harmonise your living space with traditional Vastu Shastra principles integrated seamlessly into modern architectural design.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    icon: '🧭',
  },
  {
    title: 'Infrastructure Development',
    desc: 'Heavy civil and infrastructure works including roads, drainage, compound works, and large-scale structural development.',
    image: 'https://images.unsplash.com/photo-1590725121839-892b458a74fe?auto=format&fit=crop&w=800&q=80',
    icon: '⚙️',
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO SLIDER */}
      <HeroSlider />

      {/* ABOUT PREVIEW SECTION */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-lg overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                <img
                  src={aboutImg}
                  alt="Construction Site"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Stat Cards */}
              <div className="absolute -bottom-8 -right-8 bg-brand-navy p-6 rounded-sm shadow-2xl text-white border-b-4 border-brand-gold hidden md:block">
                <div className="text-5xl font-extrabold mb-1 text-brand-gold">25+</div>
                <div className="text-xs tracking-widest uppercase text-gray-300">Years of Excellence</div>
              </div>
            </motion.div>

            {/* Content Side */}
            <div className="lg:w-1/2 mt-8 lg:mt-0">
              <SectionHeading subtitle="About Us" title="Your Trusted Partner In Construction" />
              <p className="text-gray-600 mb-8 leading-relaxed">
                SVS Building Construction is based in Almasguda, Hyderabad, serving Suchitra and nearby areas.
                We believe construction is more than building structures — it's about creating spaces that inspire,
                protect, and enrich lives. Our skilled team brings expertise and commitment to every project.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  'Custom Dream Home Builders',
                  'On Time Completion — Guaranteed',
                  'Vastu Compliant Designs',
                  'Transparent Pricing, Zero Hidden Costs',
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 }}
                    className="flex items-center gap-3 text-brand-navy font-semibold"
                  >
                    <CheckCircle2 className="text-brand-gold shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>

              <div className="flex gap-4 flex-wrap">
                <Button to="/about" variant="outline">Learn More About Us</Button>
                <a
                  href="tel:+919100123163"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold text-brand-navy font-bold rounded-sm hover:bg-brand-navy hover:text-white transition-all duration-300"
                >
                  📞 Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE SCROLLING TEXT */}
      <ScrollingText text="Quality Construction, On Time, Every Time" />

      {/* SERVICES — IMAGE CARDS WITH HOVER REVEAL */}
      <section className="py-24 bg-brand-navy relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#fff_0,#fff_1px,transparent_0,transparent_50%)] bg-[length:20px_20px]"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-8 h-0.5 bg-brand-gold"></span>
              <span className="text-brand-gold font-bold tracking-widest uppercase text-sm">What We Do</span>
              <span className="w-8 h-0.5 bg-brand-gold"></span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white">
              Our <span className="text-brand-gold">Services</span>
            </h2>
          </div>

          <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12 md:pb-0 snap-x snap-mandatory scrollbar-hide">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-sm aspect-[4/3] cursor-pointer shadow-lg shrink-0 w-[85vw] sm:w-[400px] md:w-auto snap-center"
              >
                {/* Background Image */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />

                {/* Always-visible gradient + title at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-all duration-500 group-hover:from-brand-navy/95 group-hover:via-brand-navy/80 group-hover:to-brand-navy/50 z-10" />

                {/* Icon — visible always */}
                <div className="absolute top-5 left-5 z-20 text-3xl bg-white/10 backdrop-blur-sm p-3 rounded-md border border-white/20 group-hover:bg-brand-gold group-hover:scale-110 transition-all duration-300">
                  {service.icon}
                </div>

                {/* Bottom content — always visible title */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <h3 className="text-white font-bold text-xl mb-2 group-hover:text-brand-gold transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description — slides up on hover */}
                  <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-all duration-500 ease-in-out">
                    <p className="text-gray-200 text-sm leading-relaxed mb-4">
                      {service.desc}
                    </p>
                    <a
                      href="/services"
                      className="inline-flex items-center gap-2 text-brand-gold text-sm font-bold uppercase tracking-wider hover:gap-4 transition-all"
                    >
                      Learn More <span>→</span>
                    </a>
                  </div>

                  {/* Gold underline */}
                  <div className="w-8 h-0.5 bg-brand-gold mt-2 group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button to="/services" variant="primary">View All Services</Button>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-brand-gray border-y border-gray-200">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Projects Completed' },
              { value: '25+', label: 'Years Experience' },
              { value: '4.8★', label: 'Google Rating' },
              { value: '100%', label: 'Client Satisfaction' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-2">{stat.value}</div>
                <div className="text-gray-500 font-semibold uppercase text-xs tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTO-SCROLLING REVIEWS */}
      <ReviewsScroller />
    </div>
  );
}
