"use client";

import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navLinks = [
  { href: "/anillos", label: "Anillos" },
  { href: "/cadenas", label: "Cadenas" },
  { href: "/gorras", label: "Gorras" },
  { href: "/collections", label: "Colecciones" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 h-[70px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-full">
          {/* Carrito - Izquierda */}
          <div className="flex-shrink-0">
            <Link href="/cart" className="relative p-2 group">
              <ShoppingCart className="w-6 h-6 text-[#0B0B0B] group-hover:text-[#3B6EA8] transition-colors" />
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-[#0B0B0B] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>
          </div>

          {/* Logo - Centro */}
          <div className="flex-shrink-0 absolute left-1/2 -translate-x-1/2">
            <Link href="/" className="font-display text-2xl tracking-wider text-[#0B0B0B] hover:opacity-80 transition-opacity">
              BUMBAIOO
            </Link>
          </div>

          {/* Links - Derecha */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-heading text-sm font-medium text-[#6A6A6A] hover:text-[#0B0B0B] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0B0B0B] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Menu Mobile */}
          <div className="flex-shrink-0 md:hidden">
            <button
              className="p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X className="w-6 h-6 text-[#0B0B0B]" />
              ) : (
                <Menu className="w-6 h-6 text-[#0B0B0B]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "md:hidden absolute left-0 right-0 bg-white border-b border-gray-200 transition-all duration-300",
            isOpen ? "top-[70px] opacity-100" : "top-[-100%] opacity-0"
          )}
        >
          <div className="flex flex-col p-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-heading text-sm font-medium text-[#6A6A6A] hover:text-[#0B0B0B] transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}