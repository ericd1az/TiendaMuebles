import type { Product } from "@/types";

export const initialProducts: Product[] = [
  {
    id: "1",
    name: "Sofá Linen Oslo",
    shortDescription: "Sofá de tres plazas en lino natural con estructura de roble.",
    description:
      "Sofá de tres plazas tapizado en lino natural. Estructura de madera de roble con acabado mate. Ideal para salas amplias que buscan calidez y minimalismo. Incluye cojines de respaldo desmontables para facilitar la limpieza.",
    price: 1299,
    category: "sofas",
    image:
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
    featured: true,
  },
  {
    id: "2",
    name: "Mesa Nórdica Aura",
    shortDescription: "Mesa de comedor en nogal claro para seis personas.",
    description:
      "Mesa de comedor para seis personas en madera de nogal claro. Patas cónicas y superficie lisa con protección natural resistente a manchas. Un punto focal elegante para reuniones en casa.",
    price: 849,
    category: "mesas",
    image:
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80",
    featured: true,
  },
  {
    id: "3",
    name: "Silla Escandinava Luma",
    shortDescription: "Silla de comedor con respaldo curvo y asiento en tono crema.",
    description:
      "Silla de comedor con respaldo curvo y asiento tapizado en tono crema. Perfecta para espacios luminosos. Estructura de madera ligera y ergonómica para uso diario.",
    price: 189,
    category: "sillas",
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80",
    featured: true,
  },
  {
    id: "4",
    name: "Cama Platform Serene",
    shortDescription: "Cama queen de diseño flotante en madera clara.",
    description:
      "Cama queen con cabecera baja en madera clara. Diseño flotante que aporta ligereza visual al dormitorio. Compatible con colchones estándar y fácil de ensamblar.",
    price: 1599,
    category: "camas",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    featured: true,
  },
  {
    id: "5",
    name: "Lámpara Arco Bruma",
    shortDescription: "Lámpara de pie con brazo arqueado y luz cálida.",
    description:
      "Lámpara de pie con brazo arqueado y pantalla de lino. Luz cálida ideal para rincones de lectura o sala de estar. Base estable en metal con acabado mate.",
    price: 279,
    category: "decoracion",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    featured: true,
  },
  {
    id: "6",
    name: "Sofá Modular Haven",
    shortDescription: "Sofá modular configurable en tonos beige.",
    description:
      "Sofá modular en tonos beige con cojines desmontables. Configurable según tu espacio: esquina, recto o chaise longue. Tapizado resistente y fácil de mantener.",
    price: 1899,
    category: "sofas",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    featured: true,
  },
  {
    id: "7",
    name: "Mesa Centro Madera",
    shortDescription: "Mesa de centro en madera maciza con bordes suaves.",
    description:
      "Mesa de centro rectangular en madera maciza con bordes suaves y acabado natural. Perfecta para complementar tu sala sin recargar el espacio.",
    price: 349,
    category: "mesas",
    image:
      "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80",
  },
  {
    id: "8",
    name: "Silla Lounge Calma",
    shortDescription: "Butaca tapizada en terciopelo color arena.",
    description:
      "Butaca tapizada en terciopelo suave color arena. Patas de madera torneada y profundidad generosa para momentos de descanso. Ideal junto a ventana o chimenea.",
    price: 459,
    category: "sillas",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
  },
  {
    id: "9",
    name: "Cama King Essence",
    shortDescription: "Cama king con marco envolvente en madera clara.",
    description:
      "Cama king con marco envolvente en tono madera clara. Estilo contemporáneo y acogedor que transforma el dormitorio principal. Cabecera acolchada para mayor confort.",
    price: 2199,
    category: "camas",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  },
  {
    id: "10",
    name: "Espejo Arco Luna",
    shortDescription: "Espejo de pared con marco arqueado en madera natural.",
    description:
      "Espejo de pared con marco arqueado en madera natural. Pieza decorativa atemporal que amplía visualmente cualquier habitación. Listo para colgar.",
    price: 159,
    category: "decoracion",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
  },
  {
    id: "11",
    name: "Sofá Chesterfield Suave",
    shortDescription: "Sofá de dos plazas con capitoné en tela color crema.",
    description:
      "Sofá de dos plazas con capitoné discreto en tela color crema. Elegancia clásica renovada para salas con carácter. Asiento profundo y respaldo alto.",
    price: 999,
    category: "sofas",
    image:
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80",
  },
  {
    id: "12",
    name: "Escritorio Minimal Oak",
    shortDescription: "Escritorio compacto en roble con cajón integrado.",
    description:
      "Escritorio compacto en roble claro con cajón integrado. Perfecto para home office en espacios reducidos. Superficie amplia para laptop y accesorios.",
    price: 529,
    category: "mesas",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  },
];

/** @deprecated Usar useProducts() desde ProductsContext */
export const products = initialProducts;
