import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-light/60 bg-beige">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl font-semibold text-lumina-text">Lumina Home</p>
            <p className="mt-3 text-sm leading-relaxed text-lumina-muted">
              Muebles con alma. Diseño minimalista para espacios que inspiran calma y elegancia.
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-lumina-text">Enlaces</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/catalogo" className="text-sm text-lumina-muted hover:text-lumina-text">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-lumina-muted hover:text-lumina-text">
                  Mi cuenta
                </Link>
              </li>
              <li>
                <Link href="/login/admin" className="text-sm text-lumina-muted hover:text-lumina-text">
                  Administrador
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium text-lumina-text">Contacto</p>
            <p className="mt-3 text-sm text-lumina-muted">hola@luminahome.com</p>
            <p className="text-sm text-lumina-muted">+52 55 1234 5678</p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-light/60 pt-6 text-center text-xs text-lumina-muted">
          © {new Date().getFullYear()} Lumina Home. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
