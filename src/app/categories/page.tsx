import { CategoryCard } from "@/components/category/category-card";
import { CATEGORIES } from "@/types";

const categoryHref: Record<string, string> = {
  rings: "/anillos",
  chains: "/cadenas",
  glasses: "/collections",
  caps: "/gorras",
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen py-20 px-4 max-w-7xl mx-auto">
      <h1 className="font-display text-5xl text-[#0B0B0B] text-center mb-4">CATEGORÍAS</h1>
      <p className="text-[#6A6A6A] text-center mb-12">Compra por categoría</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {CATEGORIES.map((category) => (
          <CategoryCard
            key={category.id}
            name={category.name}
            image={category.image}
            href={categoryHref[category.id] || "/collections"}
          />
        ))}
      </div>
    </div>
  );
}