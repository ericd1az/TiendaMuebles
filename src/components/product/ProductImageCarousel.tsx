"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDE_COUNT = 4;

interface ProductImageCarouselProps {
  image: string;
  alt: string;
}

export default function ProductImageCarousel({
  image,
  alt,
}: ProductImageCarouselProps) {
  const images = Array.from({ length: SLIDE_COUNT }, () => image);
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    setCurrent((index + images.length) % images.length);
  };

  const goPrev = () => goTo(current - 1);
  const goNext = () => goTo(current + 1);

  return (
    <div className="space-y-4">
      <div className="group relative aspect-square overflow-hidden rounded-3xl bg-beige shadow-sm">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative h-full w-full"
          >
            <Image
              src={images[current]}
              alt={`${alt} — imagen ${current + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={current === 0}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={goPrev}
          aria-label="Imagen anterior"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-lumina-text shadow-sm transition-opacity hover:bg-white focus:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Imagen siguiente"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-lumina-text shadow-sm transition-opacity hover:bg-white focus:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
        >
          <ChevronRight size={20} />
        </button>

        <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-lumina-muted shadow-sm">
          {current + 1} / {images.length}
        </span>
      </div>

      <div className="flex justify-center gap-2">
        {images.map((img, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Ver imagen ${index + 1}`}
            className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 transition-colors ${
              current === index
                ? "border-wood-dark"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={img}
              alt={`${alt} miniatura ${index + 1}`}
              fill
              className="object-cover"
              sizes="64px"
            />
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-1.5">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Ir a imagen ${index + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              current === index
                ? "w-6 bg-wood-dark"
                : "w-1.5 bg-gray-light hover:bg-wood/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
