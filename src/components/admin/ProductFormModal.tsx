"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { categories } from "@/data/categories";
import type { Product } from "@/types";
import type { Category } from "@/types";
import Button from "@/components/ui/Button";

type ProductFormData = Omit<Product, "id">;

const emptyForm: ProductFormData = {
  name: "",
  shortDescription: "",
  description: "",
  price: 0,
  category: "sofas",
  image: "",
  featured: false,
};

interface ProductFormModalProps {
  open: boolean;
  product?: Product | null;
  onClose: () => void;
  onSave: (data: ProductFormData) => void;
}

export default function ProductFormModal({
  open,
  product,
  onClose,
  onSave,
}: ProductFormModalProps) {
  const [form, setForm] = useState<ProductFormData>(emptyForm);
  const isEditing = Boolean(product);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        shortDescription: product.shortDescription,
        description: product.description,
        price: product.price,
        category: product.category,
        image: product.image,
        featured: product.featured ?? false,
      });
    } else {
      setForm(emptyForm);
    }
  }, [product, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-light bg-cream px-4 py-2.5 text-sm outline-none focus:border-wood";

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-lumina-text/30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed left-1/2 top-1/2 z-[90] max-h-[90vh] w-full max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-lumina-text">
                {isEditing ? "Editar producto" : "Agregar producto"}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="rounded-full p-2 text-lumina-muted hover:bg-beige"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-lumina-text">Nombre</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-lumina-text">
                  Descripción breve
                </label>
                <input
                  required
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm({ ...form, shortDescription: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-lumina-text">
                  Descripción completa
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className={`${inputClass} resize-none`}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-lumina-text">Precio</label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={form.price || ""}
                    onChange={(e) =>
                      setForm({ ...form, price: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-lumina-text">
                    Categoría
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as Category })
                    }
                    className={inputClass}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-lumina-text">
                  URL de imagen
                </label>
                <input
                  required
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://..."
                  className={inputClass}
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-lumina-text">
                <input
                  type="checkbox"
                  checked={form.featured ?? false}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                  className="rounded border-gray-light"
                />
                Producto destacado
              </label>
              <div className="flex gap-3 pt-2">
                <Button type="submit" className="flex-1">
                  {isEditing ? "Guardar cambios" : "Agregar producto"}
                </Button>
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancelar
                </Button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
