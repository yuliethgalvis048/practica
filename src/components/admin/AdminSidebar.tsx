"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  Package,
  ShoppingCart,
  LogOut,
  Candy,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/productos", label: "Productos", icon: Package },
  { href: "/admin/pedidos", label: "Pedidos", icon: ShoppingCart },
  { href: "/admin/mensajes", label: "Mensajes", icon: MessageSquare },
];

type AdminSidebarProps = {
  onLogout: () => void;
};

export function AdminSidebar({ onLogout }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-brand-200 bg-white">
      <div className="border-b border-brand-200 p-6">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-brand-500">
          <Candy className="h-7 w-7" aria-hidden />
          Admin Sweet Candy
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-4" aria-label="Admin">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-brand-500 text-white"
                  : "text-brand-text hover:bg-brand-50"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-brand-200 p-4">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-brand-text transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-5 w-5" aria-hidden />
          Cerrar sesión
        </button>
        <Link
          href="/"
          className="mt-2 block text-center text-xs text-brand-muted hover:text-brand-500"
        >
          Volver a la web
        </Link>
      </div>
    </aside>
  );
}
