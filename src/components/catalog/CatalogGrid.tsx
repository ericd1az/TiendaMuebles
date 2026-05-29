"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useProducts } from "@/context/ProductsContext";
import ProductCard from "@/components/catalog/ProductCard";
import CategoryFilter from "@/components/catalog/CategoryFilter";
import FadeIn from "@/components/ui/FadeIn";

export default function CatalogGrid() {
  const { getProductsByCategory } = useProducts();
  const searchParams = useSearchParams();
  const categoriaFromUrl = searchParams.get("categoria") || "todos";
  const [active, setActive] = useState(categoriaFromUrl);

  useEffect(() => {
    setActive(categoriaFromUrl);
  }, [categoriaFromUrl]);

  const filtered = getProductsByCategory(active);

  return (
    <>
      <FadeIn className="mt-10">
        <CategoryFilter active={active} onChange={setActive} />
      </FadeIn>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product, index) => (
          <FadeIn key={product.id} delay={index * 0.05}>
            <ProductCard product={product} />
          </FadeIn>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-lumina-muted">
          No hay productos en esta categoría.
        </p>
      )}
    </>
  );
}
