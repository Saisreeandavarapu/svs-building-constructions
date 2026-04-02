import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/ui/Button';

export default function ContactUs() {
  return (
    <div>
      {/* HEADER */}
      <div className="bg-brand-gray pt-32 sm:pt-36 md:pt-40 pb-16 sm:pb-20 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-navy mb-3 sm:mb-4">
            Contact <span className="text-brand-gold">Us</span>
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm font-medium tracking-wide uppercase">
            Home / Contact Us
          </p>
        </div>
      </div>

      <section className="py-16 sm:py-20 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 sm:gap-12 md:gap-16">

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="bg-brand-navy text-white p-5 sm:p-8 md:p-10 rounded-sm shadow-xl">
                <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-brand-gold">
                  Get in Touch
                </h3>

                <div className="space-y-6 sm:space-y-8">
                  {[
                    { Icon: MapPin, title: "Office Location", text: "19-292, Almasguda,\nHyderabad, Telangana 500112" },
                    { Icon: Phone, title: "Call Us", text: "Main: 091001 23163" },
                    { Icon: Mail, title: "Email Us", text: "info@svsconstructions.com\nsupport@svsconstructions.com" },
                    { Icon: Clock, title: "Working Hours", text: "Mon - Fri: 8:00 AM - 6:00 PM\nSat - Sun: Closed" },
                  ].map(({ Icon, title, text }, i) => (
                    <div key={i} className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                        <Icon size={20} className="text-brand-gold" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base sm:text-lg mb-1">{title}</h4>
                        <p className="text-gray-400 text-xs sm:text-sm md:text-base whitespace-pre-line">
                          {text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <div className="bg-white p-5 sm:p-8 md:p-10 border border-gray-100 rounded-sm shadow-lg">

                <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                  <span className="w-6 sm:w-8 h-0.5 bg-brand-gold"></span>
                  <span className="text-brand-navy font-bold tracking-widest uppercase text-xs sm:text-sm">
                    Send a Message
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy mb-6 sm:mb-8">
                  Ready To Build? Let's Talk!
                </h2>

                {/* FORM */}
                <form className="space-y-4 sm:space-y-5">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-brand-navy mb-1 sm:mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2.5 sm:px-4 sm:py-3 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-brand-navy mb-1 sm:mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2.5 sm:px-4 sm:py-3 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-brand-navy mb-1 sm:mb-2">
                      Service Needed
                    </label>
                    <select className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2.5 sm:px-4 sm:py-3 text-sm text-gray-500 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold">
                      <option>Select a service...</option>
                      <option>Commercial Construction</option>
                      <option>Infrastructure</option>
                      <option>Renovations</option>
                      <option>Project Management</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-brand-navy mb-1 sm:mb-2">
                      Your Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your project..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2.5 sm:px-4 sm:py-3 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold resize-none"
                    />
                  </div>

                  <Button variant="primary" className="w-full sm:w-auto mt-4 sm:mt-6">
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* MAP */}
          <div className="mt-10 sm:mt-12 md:mt-16">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15234.332306911682!2d78.5303649!3d17.332997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba26be39b9229%3A0xcad0a012e105eefa!2sAlmasguda%2C%20Hyderabad%2C%20Telangana%20500058!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="300"
              className="sm:h-[350px] md:h-[450px] rounded-sm shadow-md"
              style={{ border: 0 }}
              loading="lazy"
              title="Google Maps"
            ></iframe>
          </div>

        </div>
      </section>
    </div>
  );
}