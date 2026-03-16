"use client";

import Link from "next/link";
import { Instagram, Twitter, Facebook, Mail } from "lucide-react";

const footerLinks = {
  shop: [
    { label: "Todos los Productos", href: "/collections" },
    { label: "Anillos", href: "/categories/rings" },
    { label: "Cadenas", href: "/categories/chains" },
    { label: "Lentes", href: "/categories/glasses" },
    { label: "Gorras", href: "/categories/caps" },
  ],
  customerService: [
    { label: "Contáctanos", href: "/contact" },
    { label: "Envíos", href: "/shipping" },
    { label: "Devoluciones", href: "/returns" },
    { label: "FAQ", href: "/faq" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Mail, href: "mailto:hello@bumbaioo.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="font-display text-2xl tracking-wider text-white">
              BUMBAIOO
            </Link>
            <p className="text-gray-400 text-sm">
              Streetwear y joyería urbana de lujo. Anillos de acero, cadenas, lentes y gorras.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Tienda</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Servicio al Cliente</h4>
            <ul className="space-y-2">
              {footerLinks.customerService.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Bumbaioo. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}