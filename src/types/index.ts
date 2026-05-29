export type Category =
  | "sofas"
  | "mesas"
  | "sillas"
  | "camas"
  | "decoracion";

export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  featured?: boolean;
}

export interface CategoryItem {
  id: Category;
  name: string;
  image: string;
  description: string;
}
