import { ProductGrid } from "@/components/product/product-grid";
import { getProducts } from "@/data/products";

export default function CollectionsPage() {
  const products = getProducts();

  return (
    <div className="min-h-screen py-20 px-4 max-w-7xl mx-auto">
      <h1 className="font-display text-5xl text-[#0B0B0B] text-center mb-4">TODOS LOS PRODUCTOS</h1>
      <p className="text-[#6A6A6A] text-center mb-12">Explora nuestra colección completa</p>
      <ProductGrid products={products} />
    </div>
  );
}