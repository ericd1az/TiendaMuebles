"use client";

import { categoryLabels } from "@/data/categories";
import { getProductSalesRevenue } from "@/data/adminMock";
import { formatPrice } from "@/lib/utils";
import { useProducts } from "@/context/ProductsContext";

export default function DashboardProductsTable() {
  const { products } = useProducts();

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="border-b border-gray-light/60 px-6 py-4">
        <h2 className="font-serif text-xl text-lumina-text">Ventas por producto</h2>
        <p className="mt-1 text-xs text-lumina-muted">
          Ingresos generados por cada artículo
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-light/60 bg-cream/50 text-lumina-muted">
              <th className="px-6 py-3 font-medium">Nombre</th>
              <th className="px-6 py-3 font-medium">Categoría</th>
              <th className="px-6 py-3 font-medium">Precio</th>
              <th className="px-6 py-3 font-medium text-right">Ventas generadas</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-gray-light/40 last:border-0"
              >
                <td className="px-6 py-4 text-lumina-text">{product.name}</td>
                <td className="px-6 py-4 text-lumina-muted">
                  {categoryLabels[product.category]}
                </td>
                <td className="px-6 py-4 text-lumina-text">
                  {formatPrice(product.price)}
                </td>
                <td className="px-6 py-4 text-right font-medium text-wood-dark">
                  {formatPrice(getProductSalesRevenue(product.id))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
