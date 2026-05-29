"use client";

import ProductCard from "@/components/catalog/ProductCard";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { useProducts } from "@/context/ProductsContext";

export default function FeaturedProducts() {
  const { getFeaturedProducts } = useProducts();
  const featured = getFeaturedProducts();

  return (
    <section className="bg-beige py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="font-serif text-3xl text-lumina-text sm:text-4xl">
              Productos destacados
            </h2>
            <p className="mt-2 text-sm text-lumina-muted">
              Nuestras piezas más elegidas por nuestros clientes
            </p>
          </div>
          <Button href="/catalogo" variant="outline">
            Ver todo
          </Button>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, index) => (
            <FadeIn key={product.id} delay={index * 0.1}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
