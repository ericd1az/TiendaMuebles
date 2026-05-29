import { Suspense } from "react";
import CatalogGrid from "@/components/catalog/CatalogGrid";
import FadeIn from "@/components/ui/FadeIn";

export default function CatalogoPage() {
  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="text-center">
          <h1 className="font-serif text-4xl text-lumina-text">Catálogo</h1>
          <p className="mx-auto mt-3 max-w-lg text-sm text-lumina-muted">
            Explora nuestra colección de muebles diseñados para espacios luminosos y acogedores
          </p>
        </FadeIn>

        <Suspense fallback={<p className="mt-12 text-center text-lumina-muted">Cargando...</p>}>
          <CatalogGrid />
        </Suspense>
      </div>
    </div>
  );
}
