"use client";

import { notFound } from "next/navigation";
import { useProducts } from "@/context/ProductsContext";
import ProductDetailView from "@/components/product/ProductDetailView";

interface ProductPageClientProps {
  id: string;
}

export default function ProductPageClient({ id }: ProductPageClientProps) {
  const { getProductById } = useProducts();
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}
