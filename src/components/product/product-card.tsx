"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/types";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="group bg-white rounded-xl p-4 hover:shadow-xl transition-all duration-300 shadow-md"
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-square mb-4 overflow-hidden rounded-lg bg-gray-100">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-[#6A6A6A]">
              Sin Imagen
            </div>
          )}
          <motion.div 
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2"
          >
            <Button size="sm" variant="black">
              <Eye className="w-4 h-4 mr-1" />
              Vista Rápida
            </Button>
          </motion.div>
        </div>
      </Link>

      <div className="space-y-2">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-heading font-semibold text-[#0B0B0B] group-hover:text-[#3B6EA8] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-[#6A6A6A] text-sm line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-heading font-bold text-[#0B0B0B] text-lg">
            ${product.price.toFixed(2)}
          </span>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => addItem(product, 1)}
            disabled={!product.inStock}
            className="px-3 py-1.5 bg-[#0B0B0B] text-white text-sm font-semibold rounded-lg hover:bg-[#333333] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-4 h-4 inline mr-1" />
            Agregar
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}