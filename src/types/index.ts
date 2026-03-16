export const ProductCategory = {
  RINGS: "rings",
  CHAINS: "chains",
  GLASSES: "glasses",
  CAPS: "caps",
  BRACELETS: "bracelets",
  ACCESSORIES: "accessories",
} as const;

export type ProductCategoryType = (typeof ProductCategory)[keyof typeof ProductCategory];

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategoryType;
  images: string[];
  sizes?: string[];
  inStock: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export const CATEGORIES: { id: ProductCategoryType; name: string; image: string }[] = [
  { id: ProductCategory.RINGS, name: "Anillos", image: "/images/product-1.jpg" },
  { id: ProductCategory.CHAINS, name: "Cadenas", image: "/images/product-2.jpg" },
  { id: ProductCategory.GLASSES, name: "Lentes", image: "/images/product-3.jpg" },
  { id: ProductCategory.CAPS, name: "Gorras", image: "/images/product-4.jpg" },
];

export const CATEGORY_LABELS: Record<ProductCategoryType, string> = {
  rings: "Anillos",
  chains: "Cadenas",
  glasses: "Lentes",
  caps: "Gorras",
  bracelets: "Pulseras",
  accessories: "Accesorios",
};