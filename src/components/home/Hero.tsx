"use client";

import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-beige">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-24">
        <FadeIn>
          <p className="text-sm font-medium uppercase tracking-widest text-wood-dark">
            Colección 2026
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-lumina-text sm:text-5xl lg:text-6xl">
            Hogar con luz,
            <br />
            <span className="text-wood-dark">diseño con alma</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-lumina-muted">
            Descubre muebles que transforman cada rincón en un refugio de elegancia.
            Piezas seleccionadas con materiales nobles y estética minimalista.
          </p>
          <div className="mt-8">
            <Button href="/catalogo">Explorar catálogo</Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lg shadow-wood-dark/10 lg:aspect-square">
            <Image
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80"
              alt="Sala elegante con muebles Lumina Home"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
