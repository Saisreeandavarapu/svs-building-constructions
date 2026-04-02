import { motion } from 'framer-motion';

interface ScrollingTextProps {
  text: string;
}

export default function ScrollingText({ text }: ScrollingTextProps) {
  // Duplicate text to ensure it covers more than the screen width for seamless looping
  const repeatedText = `${text} . ${text} . ${text} . ${text} . `;

  return (
    <div className="relative w-full overflow-hidden bg-white py-10 md:py-20 select-none pointer-events-none">
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "-50%" }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex whitespace-nowrap"
      >
        <span
          className="text-[12vw] md:text-[150px] font-black uppercase text-gray-300 tracking-wider leading-none inline-block px-10"
        >
          {repeatedText}
        </span>

        <span
          className="text-[12vw] md:text-[150px] font-black uppercase text-gray-300 tracking-wider leading-none inline-block px-10"
        >
          {repeatedText}
        </span>
      </motion.div>
    </div>
  );
}
