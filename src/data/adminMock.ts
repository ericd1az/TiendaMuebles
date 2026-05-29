/** Ventas acumuladas por producto (demo, solo frontend) */
export const productSalesRevenue: Record<string, number> = {
  "1": 38_970,
  "2": 25_470,
  "3": 5_670,
  "4": 47_970,
  "5": 8_370,
  "6": 56_970,
  "7": 10_470,
  "8": 13_770,
  "9": 65_970,
  "10": 3_180,
  "11": 29_970,
  "12": 15_870,
};

export function getProductSalesRevenue(productId: string): number {
  return productSalesRevenue[productId] ?? 0;
}
