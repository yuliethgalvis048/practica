"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  tienda: [
    { href: "/productos", label: "Catálogo" },
    { href: "/galeria", label: "Galería" },
    { href: "/contacto", label: "Contacto" },
  ],
  empresa: [
    { href: "/nosotros", label: "Sobre nosotros" },
    { href: "/contacto", label: "Pedidos corporativos" },
    { href: "/admin", label: "Administración" },
  ],
};

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-24 bg-brand-500 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-2xl font-extrabold">Sweet Candy 🍭</p>
            <p className="mt-4 text-brand-100 leading-relaxed">
              Tu tienda de dulces artesanales. Endulzamos momentos especiales
              para familias, regalos y eventos.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 p-2 transition hover:bg-white/25"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 p-2 transition hover:bg-white/25"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold">Tienda</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.tienda.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-100 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">Empresa</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-100 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">Contacto</h3>
            <ul className="mt-4 space-y-3 text-brand-100">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                Calle Dulce 12, Madrid
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 shrink-0" aria-hidden />
                +34 600 123 456
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 shrink-0" aria-hidden />
                hola@sweetcandy.es
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-6 text-center text-sm text-brand-100">
          © {new Date().getFullYear()} Sweet Candy. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
