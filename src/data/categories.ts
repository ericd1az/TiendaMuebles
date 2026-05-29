import type { CategoryItem } from "@/types";

export const categories: CategoryItem[] = [
  {
    id: "sofas",
    name: "Sofás",
    description: "Comodidad y estilo para tu sala",
    image:
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80",
  },
  {
    id: "mesas",
    name: "Mesas",
    description: "Centros de reunión elegantes",
    image:
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&q=80",
  },
  {
    id: "sillas",
    name: "Sillas",
    description: "Diseño ergonómico y refinado",
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80",
  },
  {
    id: "camas",
    name: "Camas",
    description: "Descanso en su máxima expresión",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80",
  },
  {
    id: "decoracion",
    name: "Decoración",
    description: "Detalles que transforman espacios",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80",
  },
];

export const categoryLabels: Record<string, string> = {
  sofas: "Sofás",
  mesas: "Mesas",
  sillas: "Sillas",
  camas: "Camas",
  decoracion: "Decoración",
  todos: "Todos",
};
