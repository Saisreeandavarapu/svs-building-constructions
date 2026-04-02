import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ButtonProps {
  to?: string;
  variant?: 'primary' | 'outline' | 'white';
  children: React.ReactNode;
  icon?: boolean;
  className?: string;
}

export default function Button({ to, variant = 'primary', children, icon = true, className = '' }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-8 py-4 font-bold tracking-wider uppercase text-sm transition-all duration-300 relative overflow-hidden group rounded-sm";
  
  const variants = {
    primary: "bg-brand-gold text-brand-navy hover:bg-brand-navy hover:text-white",
    outline: "border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white",
    white: "bg-white text-brand-navy hover:bg-brand-gold hover:text-brand-navy"
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />}
    </>
  );

  return to ? (
    <Link to={to} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {content}
    </Link>
  ) : (
    <button className={`${baseStyles} ${variants[variant]} ${className}`}>
      {content}
    </button>
  );
}
