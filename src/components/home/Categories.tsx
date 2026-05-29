"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import FadeIn from "@/components/ui/FadeIn";

export default function Categories() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="text-center">
          <h2 className="font-serif text-3xl text-lumina-text sm:text-4xl">
            Explora por categoría
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-lumina-muted">
            Encuentra la pieza perfecta para cada espacio de tu hogar
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat, index) => (
            <FadeIn key={cat.id} delay={index * 0.08}>
              <Link href={`/catalogo?categoria=${cat.id}`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-wood-dark/50 to-transparent" />
                    <div className="absolute bottom-0 p-4">
                      <h3 className="font-serif text-lg text-white">{cat.name}</h3>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
