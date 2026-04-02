import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        
        {/* Brand & About */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-gold rounded-md flex items-center justify-center shrink-0">
              <span className="text-brand-navy font-bold text-xl">S</span>
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-wider text-white">SVS BUILDING CONSTRUCTION</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Build your dream home with us. Custom home builder Construction Renovation Planning On time completion Vastu plan.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-colors font-bold text-xs">
              FB
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-colors font-bold text-xs">
              TW
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-colors font-bold text-xs">
              IN
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-colors font-bold text-xs">
              IG
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-1/2 after:h-0.5 after:bg-brand-gold">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {[
              { name: 'About Us', path: '/about' },
              { name: 'Our Services', path: '/services' },
              { name: 'Recent Projects', path: '/projects' },
              { name: 'Contact Us', path: '/contact' }
            ].map(link => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-400 hover:text-brand-gold flex items-center gap-2 group transition-colors">
                  <ArrowRight size={14} className="text-brand-gold group-hover:translate-x-1 transition-transform" />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services */}
        <div>
          <h4 className="text-xl font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-1/2 after:h-0.5 after:bg-brand-gold">
            Our Services
          </h4>
          <ul className="space-y-3">
            {[
              'Commercial Construction',
              'Infrastructure Development',
              'Renovations & Remodeling',
              'Residential Projects',
              'Project Management'
            ].map(service => (
              <li key={service} className="text-gray-400 hover:text-brand-gold flex items-center gap-2 group transition-colors cursor-pointer">
                <ArrowRight size={14} className="text-brand-gold group-hover:translate-x-1 transition-transform" />
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-1/2 after:h-0.5 after:bg-brand-gold">
            Contact Info
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={20} className="text-brand-gold shrink-0 mt-1" />
              <span className="text-gray-400">19-292, Almasguda, Hyderabad, Telangana 500112</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-brand-gold shrink-0" />
              <a href="tel:+919100123163" className="text-gray-400 hover:text-brand-gold transition-colors">091001 23163</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-brand-gold shrink-0" />
              <a href="mailto:info@email.com" className="text-gray-400 hover:text-brand-gold transition-colors">info@email.com</a>
            </li>
          </ul>
        </div>

      </div>
      <div className="container mx-auto px-6 lg:px-12 mt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} SVS Building Construction. All Rights Reserved. | Suchitra & Nearby Areas, Hyderabad.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-brand-gold">Privacy Policy</a>
          <a href="#" className="hover:text-brand-gold">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}
