# Lumina Home

Tienda de muebles minimalista y elegante. Proyecto frontend con Next.js, React, Tailwind CSS y Framer Motion.

## Inicio rápido

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Inicio — hero, categorías, destacados, banner |
| `/catalogo` | Catálogo con filtro por categoría |
| `/producto/[id]` | Detalle de producto |
| `/login` | Login cliente (solo UI) |
| `/login/admin` | Login administrador (solo UI) |
| `/admin` | Panel administrador (datos mock) |

## Estructura

```
src/
├── app/           # Rutas y layouts
├── components/    # UI reutilizable por sección
├── data/          # Mock data (productos, categorías)
├── lib/           # Utilidades
└── types/         # Tipos TypeScript
```

## Tecnologías

- Next.js 16
- React 19
- Tailwind CSS 4
- Framer Motion
- Lucide React (iconos)
