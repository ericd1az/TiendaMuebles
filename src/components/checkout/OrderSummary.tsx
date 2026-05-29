import Image from "next/image";
import { useCart } from "@/context/CartContext";
import {
  calculateShipping,
  calculateTotal,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/utils";

export default function OrderSummary() {
  const { items, subtotal } = useCart();
  const shipping = calculateShipping(subtotal);
  const total = calculateTotal(subtotal);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="font-serif text-xl text-lumina-text">Resumen del pedido</h2>

      <ul className="mt-5 max-h-64 space-y-3 overflow-y-auto">
        {items.map((item) => (
          <li key={item.product.id} className="flex gap-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-beige">
              <Image
                src={item.product.image}
                alt={item.product.name}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-lumina-text">{item.product.name}</p>
              <p className="text-xs text-lumina-muted">Cantidad: {item.quantity}</p>
            </div>
            <p className="shrink-0 text-sm font-medium text-wood-dark">
              {formatPrice(item.product.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <dl className="mt-5 space-y-2 border-t border-gray-light/60 pt-5 text-sm">
        <div className="flex justify-between text-lumina-muted">
          <dt>Subtotal</dt>
          <dd className="text-lumina-text">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-lumina-muted">
          <dt>Envío</dt>
          <dd className="text-lumina-text">
            {shipping === 0 ? (
              <span className="text-wood-dark">Gratis</span>
            ) : (
              formatPrice(shipping)
            )}
          </dd>
        </div>
        {subtotal < FREE_SHIPPING_THRESHOLD && subtotal > 0 && (
          <p className="text-xs text-lumina-muted">
            Envío gratis en compras mayores a {formatPrice(FREE_SHIPPING_THRESHOLD)}
          </p>
        )}
        <div className="flex justify-between border-t border-gray-light/60 pt-3">
          <dt className="font-medium text-lumina-text">Total</dt>
          <dd className="font-serif text-xl text-lumina-text">{formatPrice(total)}</dd>
        </div>
      </dl>
    </div>
  );
}
