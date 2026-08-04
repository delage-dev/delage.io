"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "motion/react";
import { Lightbox } from "@/components/Lightbox";

export function Figure({
  src,
  alt,
  caption,
  wide = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <figure className={`my-8 mx-auto ${wide ? "" : "max-w-[280px] sm:max-w-[320px]"}`}>
        <div
          className="border-2 border-[--border-color] cursor-pointer group overflow-hidden"
          style={{ boxShadow: "4px 4px 0px #8e7dbe30", background: "var(--bg-card)" }}
          onClick={() => setOpen(true)}
        >
          <Image
            src={src}
            alt={alt}
            width={wide ? 1200 : 640}
            height={wide ? 800 : 1390}
            className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
            sizes={wide ? "(max-width: 768px) 100vw, 65ch" : "320px"}
          />
        </div>
        {caption && (
          <figcaption
            className="font-retro text-[0.95rem] text-[--text-faint] mt-2 text-center"
            style={{ lineHeight: 1.4 }}
          >
            {caption}
          </figcaption>
        )}
      </figure>
      <AnimatePresence>
        {open && (
          <Lightbox src={src} alt={alt} caption={caption ?? alt} onClose={() => setOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
