"use client";

import { categoryLabels } from "@/data/categories";
import type { Category } from "@/types";

const filterOptions: (Category | "todos")[] = [
  "todos",
  "sofas",
  "mesas",
  "sillas",
  "camas",
  "decoracion",
];

interface CategoryFilterProps {
  active: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {filterOptions.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => onChange(cat)}
          className={`rounded-full px-4 py-2 text-sm transition-colors ${
            active === cat
              ? "bg-wood-dark text-white"
              : "bg-white text-lumina-muted hover:bg-beige hover:text-lumina-text"
          }`}
        >
          {categoryLabels[cat]}
        </button>
      ))}
    </div>
  );
}
