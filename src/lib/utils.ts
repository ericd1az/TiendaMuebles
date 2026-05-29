export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
  }).format(price);
}

export const FREE_SHIPPING_THRESHOLD = 3000;
export const SHIPPING_COST = 199;

export function calculateShipping(subtotal: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
}

export function calculateTotal(subtotal: number): number {
  return subtotal + calculateShipping(subtotal);
}
