import { motion } from 'framer-motion';

export default function FloatingWhatsApp() {
  const phoneNumber = "919100123163";

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 group"
      title="Chat on WhatsApp"
    >
      {/* Pulsing ring */}
      <span className="absolute inset-0 rounded-full bg-green-400 opacity-30 animate-ping" />

      {/* Main button — House shape with WhatsApp green */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-16 h-16 bg-green-500 hover:bg-green-600 transition-colors duration-300 shadow-2xl flex items-center justify-center rounded-full"
      >
        {/* House SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          className="w-9 h-9"
          fill="none"
        >
          {/* WhatsApp body (house shape) */}
          {/* Roof */}
          <polygon points="32,6 5,28 59,28" fill="white" opacity="0.95" />
          {/* Door column */}
          <rect x="10" y="28" width="44" height="30" rx="1" fill="white" opacity="0.95" />
          {/* Door */}
          <rect x="24" y="38" width="16" height="20" rx="2" fill="#22c55e" />
          {/* Chimney */}
          <rect x="42" y="12" width="7" height="14" rx="1" fill="white" opacity="0.95" />
          {/* WhatsApp speech bubble mark inside door area */}
          <circle cx="32" cy="29" r="7" fill="#22c55e" />
          <path d="M32 23c-3.3 0-6 2.7-6 6 0 1 .3 2 .8 2.8L26 35l3.3-.8c.8.4 1.7.8 2.7.8 3.3 0 6-2.7 6-6s-2.7-6-6-6zm3 8.5c-.1.3-.6.7-1 .7-.4.1-1 .1-1.4-.1-.4-.1-1-.4-1.7-.9-.6-.5-1.1-1-1.5-1.5-.3-.4-.5-.8-.5-1.3 0-.4.1-.8.4-1.1.2-.3.4-.4.6-.4h.3c.2 0 .3 0 .5.4.2.4.6 1.3.7 1.4.1.1.1.3 0 .4l-.3.4c-.1.1-.2.2-.1.4.2.3.5.7.8 1s.7.6 1.1.8c.2.1.3.1.4 0l.3-.4c.1-.1.3-.2.5-.1.4.2 1.3.6 1.5.7.2.1.3.2.3.3v.3z" fill="white" />
        </svg>
      </motion.div>

      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-brand-navy text-white text-xs font-bold px-3 py-1.5 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
        Chat on WhatsApp
      </span>
    </a>
  );
}
