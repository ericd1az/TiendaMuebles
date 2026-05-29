"use client";

import { LayoutDashboard, Package, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
  { icon: Package, label: "Productos", href: "/admin/productos" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-56 flex-col border-r border-gray-light/60 bg-white">
      <div className="border-b border-gray-light/60 px-5 py-6">
        <Link href="/" className="font-serif text-xl font-semibold text-lumina-text">
          Lumina Home
        </Link>
        <p className="mt-1 text-xs text-lumina-muted">Panel administrador</p>
      </div>

      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-beige font-medium text-lumina-text"
                      : "text-lumina-muted hover:bg-beige hover:text-lumina-text"
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-gray-light/60 px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-lumina-muted transition-colors hover:bg-beige hover:text-lumina-text"
        >
          <LogOut size={18} />
          Salir
        </Link>
      </div>
    </aside>
  );
}
