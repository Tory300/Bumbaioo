"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ProductGrid } from "@/components/product/product-grid";
import { getProductsByCategory } from "@/data/products";

export default function AnillosPage() {
  const products = getProductsByCategory("rings");

  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/images/anillos-bg.png"
          alt="Anillos Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen py-24 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-5xl md:text-7xl text-white mb-4 drop-shadow-lg">
            ANILLOS
          </h1>
          <p className="text-gray-300 text-lg">Colección premium de anillos de acero</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ProductGrid products={products} />
        </motion.div>
      </div>
    </div>
  );
}