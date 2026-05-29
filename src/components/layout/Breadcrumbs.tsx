"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const segmentLabels: Record<string, string> = {
  catalogo: "Catálogo",
  checkout: "Checkout",
  cuenta: "Mi cuenta",
  producto: "Producto",
};

function toLabel(segment: string): string {
  if (segmentLabels[segment]) {
    return segmentLabels[segment];
  }

  const decoded = decodeURIComponent(segment);
  return decoded.charAt(0).toUpperCase() + decoded.slice(1);
}

export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return null;
  }

  return (
    <div className="border-b border-gray-light/60 bg-cream/60">
      <div className="mx-auto max-w-7xl px-6 py-3 text-sm lg:px-8">
        <nav aria-label="Migas de pan">
          <ol className="flex flex-wrap items-center gap-2 text-lumina-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-lumina-text">
                Inicio
              </Link>
            </li>

            {segments.map((segment, index) => {
              const href = `/${segments.slice(0, index + 1).join("/")}`;
              const safeHref = href === "/producto" ? "/catalogo" : href;
              const isLast = index === segments.length - 1;
              const label =
                segments[index - 1] === "producto" ? "Detalle" : toLabel(segment);

              return (
                <li key={href} className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  {isLast ? (
                    <span className="font-medium text-lumina-text">{label}</span>
                  ) : (
                    <Link
                      href={safeHref}
                      className="transition-colors hover:text-lumina-text"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}
