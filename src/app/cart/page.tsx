"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const total = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-20 px-4 max-w-7xl mx-auto text-center">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="font-display text-4xl text-[#0B0B0B] mb-4">TU CARRITO ESTÁ VACÍO</h1>
        <p className="text-[#6A6A6A] mb-8">Agrega algunos productos para comenzar</p>
        <Link href="/collections">
          <Button variant="black">Continuar Comprando</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 max-w-7xl mx-auto">
      <h1 className="font-display text-4xl text-[#0B0B0B] mb-8">TU CARRITO</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedSize}`}
              className="flex gap-4 p-4 bg-white rounded-xl shadow-md"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                {item.product.images[0] ? (
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                    Sin Imagen
                  </div>
                )}
              </div>

              <div className="flex-1">
                <div className="flex justify-between">
                  <div>
                    <Link
                      href={`/product/${item.product.id}`}
                      className="font-heading font-semibold text-[#0B0B0B] hover:text-[#6A6A6A]"
                    >
                      {item.product.name}
                    </Link>
                    {item.selectedSize && (
                      <p className="text-gray-500 text-sm">Talla: {item.selectedSize}</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, Math.max(1, item.quantity - 1))
                      }
                      className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center text-[#0B0B0B] hover:border-[#0B0B0B]"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-[#0B0B0B]">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center text-[#0B0B0B] hover:border-[#0B0B0B]"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-heading font-bold text-[#0B0B0B]">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
            <h2 className="font-heading font-semibold text-xl text-[#0B0B0B] mb-4">Resumen del Pedido</h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-[#6A6A6A]">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#6A6A6A]">
                <span>Envío</span>
                <span>Calculado en checkout</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between text-[#0B0B0B] font-heading font-bold text-xl">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <Button variant="black" className="w-full mb-4">
              Proceder al Pago
            </Button>

            <button
              onClick={clearCart}
              className="w-full text-gray-400 text-sm hover:text-red-500 transition-colors"
            >
              Vaciar Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}