import { motion } from 'framer-motion';

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  centered?: boolean;
}

export default function SectionHeading({ subtitle, title, centered = false }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 mb-4"
      >
        <span className="w-8 h-0.5 bg-brand-gold"></span>
        <span className="text-brand-navy font-bold tracking-widest uppercase text-sm">{subtitle}</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl font-extrabold text-brand-navy leading-tight"
      >
        {title.split(' ').map((word, i, arr) => (
          <span key={i}>
             {i === arr.length - 1 || i === arr.length - 2 ? <span className="text-brand-gold">{word}</span> : word}{' '}
          </span>
         ))}
      </motion.h2>
    </div>
  );
}
