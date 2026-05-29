import { Package, ShoppingCart, Users, TrendingUp } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const stats = [
  { label: "Productos", value: "48", icon: Package },
  { label: "Pedidos", value: "127", icon: ShoppingCart },
  { label: "Clientes", value: "342", icon: Users },
  { label: "Ventas del mes", value: "$84,500", icon: TrendingUp },
];

export default function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <FadeIn key={stat.label} delay={index * 0.08}>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-lumina-muted">{stat.label}</p>
              <stat.icon size={18} className="text-wood" />
            </div>
            <p className="mt-2 font-serif text-2xl text-lumina-text">{stat.value}</p>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
