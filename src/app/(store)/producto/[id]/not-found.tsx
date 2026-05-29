import Link from "next/link";
import Button from "@/components/ui/Button";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-cream px-6 text-center">
      <h1 className="font-serif text-3xl text-lumina-text">Producto no encontrado</h1>
      <p className="mt-3 text-sm text-lumina-muted">
        El producto que buscas no existe en nuestro catálogo.
      </p>
      <div className="mt-8">
        <Button href="/catalogo">Volver al catálogo</Button>
      </div>
    </div>
  );
}
