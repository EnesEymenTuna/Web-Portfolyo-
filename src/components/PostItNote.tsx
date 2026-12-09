import { motion } from 'motion/react';

interface PostItNoteProps {
  quote: string;
  footnote: string;
}

export function PostItNote({ quote, footnote }: PostItNoteProps) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: 2.8 }}
      animate={{ opacity: 1, rotate: 2 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="postit-paper relative w-56 p-5 pt-7 text-[#1E232A]"
    >
      {/* Clearly visible torn-edge masking tape strip */}
      <span
        className="masking-tape pointer-events-none absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2"
        aria-hidden="true"
      />
      <p className="font-hand text-3xl font-bold leading-tight text-[#1E232A]">{quote}</p>
      <p className="mt-2 font-hand text-xl text-[#4E4730]">{footnote}</p>
    </motion.div>
  );
}
