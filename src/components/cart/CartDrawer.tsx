"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    itemCount,
    subtotal,
    removeItem,
    updateQuantity,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-lumina-text/20 backdrop-blur-sm"
            onClick={closeCart}
            aria-hidden
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-cream shadow-xl"
            role="dialog"
            aria-label="Carrito de compras"
          >
            <div className="flex items-center justify-between border-b border-gray-light/60 px-6 py-5">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-wood-dark" />
                <h2 className="font-serif text-xl text-lumina-text">
                  Tu carrito
                </h2>
                {itemCount > 0 && (
                  <span className="rounded-full bg-beige px-2 py-0.5 text-xs text-lumina-muted">
                    {itemCount} {itemCount === 1 ? "artículo" : "artículos"}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar carrito"
                className="rounded-full p-2 text-lumina-muted transition-colors hover:bg-beige hover:text-lumina-text"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <ShoppingBag
                    size={48}
                    className="text-gray-light"
                    strokeWidth={1}
                  />
                  <p className="mt-4 font-serif text-lg text-lumina-text">
                    Tu carrito está vacío
                  </p>
                  <p className="mt-2 text-sm text-lumina-muted">
                    Explora el catálogo y agrega piezas que te inspiren.
                  </p>
                  <div className="mt-6">
                    <Button href="/catalogo" onClick={closeCart}>
                      Explorar catálogo
                    </Button>
                  </div>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.product.id}
                      className="flex gap-4 rounded-2xl bg-white p-3 shadow-sm"
                    >
                      <Link
                        href={`/producto/${item.product.id}`}
                        onClick={closeCart}
                        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-beige"
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <Link
                          href={`/producto/${item.product.id}`}
                          onClick={closeCart}
                          className="truncate font-serif text-sm text-lumina-text hover:text-wood-dark"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-0.5 text-sm font-medium text-wood-dark">
                          {formatPrice(item.product.price)}
                        </p>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border border-gray-light/80 bg-cream">
                            <button
                              type="button"
                              aria-label="Reducir cantidad"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1
                                )
                              }
                              className="rounded-full p-1.5 text-lumina-muted transition-colors hover:bg-beige hover:text-lumina-text"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="min-w-[1.5rem] text-center text-sm text-lumina-text">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Aumentar cantidad"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1
                                )
                              }
                              className="rounded-full p-1.5 text-lumina-muted transition-colors hover:bg-beige hover:text-lumina-text"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label="Eliminar del carrito"
                            onClick={() => removeItem(item.product.id)}
                            className="rounded-lg p-1.5 text-lumina-muted transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gray-light/60 px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-lumina-muted">Subtotal</span>
                  <span className="font-serif text-xl text-lumina-text">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-lumina-muted">
                  Envío e impuestos calculados al finalizar (demo)
                </p>
                <div className="mt-4">
                  <Button href="/checkout" className="w-full" onClick={closeCart}>
                    Finalizar compra
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-3 w-full text-center text-sm text-lumina-muted transition-colors hover:text-lumina-text"
                >
                  Seguir comprando
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
