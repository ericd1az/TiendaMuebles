"use client";

import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";

export default function PromoBanner() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="overflow-hidden rounded-3xl bg-wood-dark px-8 py-16 text-center shadow-lg shadow-wood-dark/20 sm:px-16">
            <p className="text-sm font-medium uppercase tracking-widest text-cream/70">
              Oferta especial
            </p>
            <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
              15% de descuento en tu primera compra
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-cream/80">
              Usa el código LUMINA15 al explorar nuestro catálogo. Válido en compras superiores a $2,000.
            </p>
            <div className="mt-8">
              <Button href="/catalogo" variant="secondary">
                Aprovechar oferta
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
