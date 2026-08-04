"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function Lightbox({
  src,
  alt,
  caption,
  onClose,
}: {
  src: string;
  alt: string;
  caption: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2a243899] backdrop-blur-sm cursor-pointer"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative max-w-[90vw] max-h-[90vh] cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className="max-w-full max-h-[80vh] object-contain border-2 border-[--border-color]"
          style={{ background: "var(--bg-card)" }}
        />
        <p className="font-retro text-[1.1rem] text-[--almond-cream] text-center mt-3 max-w-lg mx-auto">
          {caption}
        </p>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 w-8 h-8 border-2 border-[--border-color] bg-[--bg-card] font-pixel text-[0.5rem] text-[--text-primary] hover:bg-[--old-rose] hover:text-[--almond-cream] transition-colors cursor-pointer flex items-center justify-center"
        >
          X
        </button>
      </motion.div>
    </motion.div>
  );
}
