import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProductById, getProducts } from "@/data/products";
import { ProductGrid } from "@/components/product/product-grid";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { cn } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/types";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getProducts()
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen py-20 px-4 max-w-7xl mx-auto">
      <Link
        href="/collections"
        className="inline-flex items-center text-[#6A6A6A] hover:text-[#0B0B0B] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver a Colecciones
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-[#6A6A6A]">
              Imagen No Disponible
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-[#0B0B0B] text-sm font-medium uppercase tracking-wider mb-2">
              {CATEGORY_LABELS[product.category as keyof typeof CATEGORY_LABELS]}
            </p>
            <h1 className="font-display text-4xl text-[#0B0B0B]">{product.name}</h1>
          </div>

          <p className="text-3xl font-heading font-bold text-[#0B0B0B]">${product.price.toFixed(2)}</p>

          <p className="text-[#6A6A6A]">{product.description}</p>

          {product.sizes && product.sizes.length > 0 && (
            <div>
              <p className="text-[#0B0B0B] font-medium mb-3">Talla</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-[#0B0B0B] hover:border-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4">
            <AddToCartButton product={product} />
          </div>

          <div className={cn("py-2 text-sm", product.inStock ? "text-green-600" : "text-red-500")}>
            {product.inStock ? "Disponible" : "Agotado"}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section>
          <h2 className="font-display text-3xl text-[#0B0B0B] mb-8">PRODUCTOS RELACIONADOS</h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}