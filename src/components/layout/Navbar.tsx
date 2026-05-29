"use client";

import { Menu, ShoppingBag, User, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const baseLinks = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { toggleCart, itemCount } = useCart();
  const { isAuthenticated, isLoading, user, logout } = useAuth();

  const navLinks = [
    ...baseLinks,
    isAuthenticated
      ? { href: "/cuenta", label: "Mi cuenta" }
      : { href: "/login", label: "Cuenta" },
  ];

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-light/60 bg-cream/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="font-serif text-2xl font-semibold tracking-wide text-lumina-text">
          Lumina Home
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-lumina-muted transition-colors hover:text-lumina-text"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {!isLoading && isAuthenticated && user && (
            <li>
              <span className="flex items-center gap-1.5 text-sm text-wood-dark">
                <User size={14} />
                {user.nombre.split(" ")[0]}
              </span>
            </li>
          )}
        </ul>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label={`Carrito${itemCount > 0 ? `, ${itemCount} artículos` : ""}`}
            onClick={toggleCart}
            className="relative rounded-full p-2 text-lumina-muted transition-colors hover:bg-beige hover:text-lumina-text"
          >
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-wood-dark px-1 text-[10px] font-medium text-white">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label="Menú"
            className="rounded-full p-2 text-lumina-muted transition-colors hover:bg-beige md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-gray-light/60 bg-cream px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-lumina-muted"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {!isLoading && isAuthenticated && user && (
              <li className="text-sm text-wood-dark">
                Hola, {user.nombre.split(" ")[0]}
              </li>
            )}
            {isAuthenticated && (
              <li>
                <button
                  type="button"
                  className="text-sm text-lumina-muted"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </button>
              </li>
            )}
            <li>
              <button
                type="button"
                className="text-sm text-lumina-muted"
                onClick={() => {
                  setMenuOpen(false);
                  toggleCart();
                }}
              >
                Carrito {itemCount > 0 && `(${itemCount})`}
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
