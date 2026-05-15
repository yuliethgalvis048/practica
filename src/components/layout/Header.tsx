"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/productos", label: "Dulces" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/galeria", label: "Galería" },
  { href: "/contacto", label: "Contacto" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (isAdmin) return null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-extrabold text-brand-500 sm:text-2xl"
          aria-label="Sweet Candy - Inicio"
        >
          Sweet Candy <span aria-hidden="true">🍭</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-medium transition-colors hover:text-brand-500 ${
                pathname === link.href ? "text-brand-500" : "text-brand-text"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button href="/productos" size="sm" variant="primary">
            <ShoppingBag className="h-4 w-4" aria-hidden />
            Ver dulces
          </Button>
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-brand-text hover:bg-brand-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-brand-200 bg-white px-4 py-6 md:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Móvil">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-lg font-medium ${
                  pathname === link.href ? "text-brand-500" : "text-brand-text"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button href="/productos" className="mt-2 w-full">
              Ver dulces
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
