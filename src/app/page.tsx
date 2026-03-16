import { Hero } from "@/components/hero/hero";
import { ProductGrid } from "@/components/product/product-grid";
import { CategoryCard } from "@/components/category/category-card";
import { getProducts } from "@/data/products";
import { CATEGORIES } from "@/types";

const categoryHref: Record<string, string> = {
  rings: "/anillos",
  chains: "/cadenas",
  glasses: "/collections",
  caps: "/gorras",
};

export default function HomePage() {
  const products = getProducts();
  const featuredProducts = products.slice(0, 4);
  const bestSellers = products.slice(4, 8);

  return (
    <div className="min-h-screen">
      <Hero
        title="COLECCIÓN DE ANILLOS DE ACERO"
        subtitle="Streetwear premium y joyería urbana de lujo para los audaces"
        ctaText="Comprar Ahora"
        ctaHref="/collections"
      />

      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl text-[#0B0B0B] mb-4">PRODUCTOS DESTACADOS</h2>
          <p className="text-[#6A6A6A]">Las piezas más populares de nuestra colección</p>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl text-[#0B0B0B] mb-4">CATEGORÍAS</h2>
            <p className="text-[#6A6A6A]">Explora nuestra colección por categoría</p>
          </div>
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
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl text-[#0B0B0B] mb-4">MÁS VENDIDOS</h2>
          <p className="text-[#6A6A6A]">Los favoritos de nuestros clientes</p>
        </div>
        <ProductGrid products={bestSellers} />
      </section>

      <section className="py-20 px-4 bg-[#0B0B0B]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl text-white mb-4">ÚNETE AL MOVIMIENTO</h2>
          <p className="text-gray-400 mb-8">Suscríbete para drops exclusivos y acceso temprano</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Ingresa tu email"
              className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg text-[#0B0B0B] placeholder:text-[#6A6A6A] focus:outline-none focus:border-[#0B0B0B]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-[#0B0B0B] font-button font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Suscribirse
            </button>
          </form>
        </div>
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl text-[#0B0B0B] mb-4">NUEVAS LLEGADAS</h2>
          <p className="text-[#6A6A6A]">Nuevos productos agregados cada semana</p>
        </div>
        <ProductGrid products={products} />
      </section>
    </div>
  );
}