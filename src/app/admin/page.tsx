import { AdminShell } from "@/components/admin/AdminShell";
import { mockOrders, mockMessages, products } from "@/lib/data";
import { formatPrice } from "@/lib/data";
import { Package, ShoppingCart, MessageSquare, TrendingUp } from "lucide-react";

const cards = [
  {
    label: "Productos activos",
    value: String(products.length),
    icon: Package,
    color: "bg-pink-100 text-pink-600",
  },
  {
    label: "Pedidos del mes",
    value: String(mockOrders.length),
    icon: ShoppingCart,
    color: "bg-purple-100 text-purple-600",
  },
  {
    label: "Mensajes nuevos",
    value: String(mockMessages.filter((m) => !m.read).length),
    icon: MessageSquare,
    color: "bg-amber-100 text-amber-600",
  },
  {
    label: "Ingresos estimados",
    value: formatPrice(
      mockOrders.reduce((sum, o) => sum + o.total, 0)
    ),
    icon: TrendingUp,
    color: "bg-emerald-100 text-emerald-600",
  },
];

export default function AdminDashboardPage() {
  return (
    <AdminShell title="Resumen">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article
            key={card.label}
            className="rounded-2xl bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-brand-muted">{card.label}</p>
              <span
                className={`rounded-xl p-2 ${card.color}`}
                aria-hidden
              >
                <card.icon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold">{card.value}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">Últimos pedidos</h2>
          <ul className="mt-4 divide-y divide-brand-100">
            {mockOrders.map((order) => (
              <li
                key={order.id}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <p className="font-semibold">{order.id}</p>
                  <p className="text-brand-muted">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-brand-500">
                    {formatPrice(order.total)}
                  </p>
                  <span className="capitalize text-brand-muted">
                    {order.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">Actividad reciente</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="rounded-xl bg-brand-50 p-3">
              Nuevo mensaje de Laura Méndez — pedido corporativo
            </li>
            <li className="rounded-xl bg-brand-50 p-3">
              Pedido SC-1042 marcado como pendiente
            </li>
            <li className="rounded-xl bg-brand-50 p-3">
              Catálogo actualizado con 6 productos
            </li>
          </ul>
        </section>
      </div>
    </AdminShell>
  );
}
