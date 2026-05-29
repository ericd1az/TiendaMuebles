"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group overflow-hidden rounded-2xl bg-white shadow-sm shadow-wood-dark/5"
    >
      <Link href={`/producto/${product.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-beige">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>

      <div className="p-5">
        <h3 className="font-serif text-lg text-lumina-text">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-lumina-muted">
          {product.shortDescription}
        </p>
        <p className="mt-2 text-sm font-medium text-wood-dark">{formatPrice(product.price)}</p>
        <div className="mt-4">
          <Button href={`/producto/${product.id}`} variant="outline" className="w-full text-xs py-2.5">
            Ver más
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
