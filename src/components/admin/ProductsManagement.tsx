"use client";

import { useState } from "react";
import Image from "next/image";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { categoryLabels } from "@/data/categories";
import { formatPrice } from "@/lib/utils";
import { useProducts } from "@/context/ProductsContext";
import type { Product } from "@/types";
import ProductFormModal from "@/components/admin/ProductFormModal";
import FadeIn from "@/components/ui/FadeIn";

export default function ProductsManagement() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const openAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleDelete = (product: Product) => {
    if (window.confirm(`¿Eliminar "${product.name}" del catálogo?`)) {
      deleteProduct(product.id);
    }
  };

  const handleSave = (data: Omit<Product, "id">) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
  };

  return (
    <>
      <FadeIn>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl text-lumina-text">Productos en venta</h1>
            <p className="mt-1 text-sm text-lumina-muted">
              {products.length} producto{products.length !== 1 ? "s" : ""} activos en el sitio
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-wood-dark px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-wood"
          >
            <Plus size={18} />
            Agregar producto
          </button>
        </div>
      </FadeIn>

      <FadeIn delay={0.1} className="mt-8">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-light/60 bg-cream/50 text-lumina-muted">
                  <th className="px-6 py-3 font-medium">Producto</th>
                  <th className="px-6 py-3 font-medium">Categoría</th>
                  <th className="px-6 py-3 font-medium">Precio</th>
                  <th className="hidden px-6 py-3 font-medium md:table-cell">
                    Descripción
                  </th>
                  <th className="px-6 py-3 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-lumina-muted">
                      No hay productos. Agrega el primero con el botón de arriba.
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr
                      key={product.id}
                      className="border-b border-gray-light/40 last:border-0"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-beige">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-lumina-text">{product.name}</p>
                            {product.featured && (
                              <span className="text-xs text-wood-dark">Destacado</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-lumina-muted">
                        {categoryLabels[product.category]}
                      </td>
                      <td className="px-6 py-4 text-lumina-text">
                        {formatPrice(product.price)}
                      </td>
                      <td className="hidden max-w-xs truncate px-6 py-4 text-lumina-muted md:table-cell">
                        {product.shortDescription}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            aria-label="Editar"
                            onClick={() => openEdit(product)}
                            className="rounded-lg p-2 text-lumina-muted transition-colors hover:bg-beige hover:text-lumina-text"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            aria-label="Eliminar"
                            onClick={() => handleDelete(product)}
                            className="rounded-lg p-2 text-lumina-muted transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </FadeIn>

      <ProductFormModal
        open={modalOpen}
        product={editingProduct}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </>
  );
}
