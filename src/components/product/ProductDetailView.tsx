"use client";

import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { categoryLabels } from "@/data/categories";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import ProductImageCarousel from "@/components/product/ProductImageCarousel";
import { useCart } from "@/context/CartContext";

interface ProductDetailViewProps {
  product: Product;
}

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addItem } = useCart();
  return (
    <div className="bg-cream py-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
        <FadeIn>
          <ProductImageCarousel image={product.image} alt={product.name} />
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="text-sm font-medium uppercase tracking-widest text-wood-dark">
            {categoryLabels[product.category]}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-lumina-text">{product.name}</h1>
          <p className="mt-4 text-2xl font-medium text-wood-dark">
            {formatPrice(product.price)}
          </p>
          <p className="mt-4 text-base text-lumina-text">{product.shortDescription}</p>
          <p className="mt-4 leading-relaxed text-lumina-muted">{product.description}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button onClick={() => addItem(product)}>Agregar al carrito</Button>
            <Button href="/catalogo" variant="outline">
              Seguir explorando
            </Button>
          </div>

          <p className="mt-6 text-xs text-lumina-muted">
            Envío gratuito en compras mayores a $3,000 · Garantía de 2 años
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
