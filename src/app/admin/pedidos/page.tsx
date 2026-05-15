import { AdminShell } from "@/components/admin/AdminShell";
import { mockOrders, formatPrice } from "@/lib/data";

const statusStyles: Record<string, string> = {
  pendiente: "bg-amber-100 text-amber-700",
  enviado: "bg-blue-100 text-blue-700",
  entregado: "bg-emerald-100 text-emerald-700",
};

export default function AdminPedidosPage() {
  return (
    <AdminShell title="Pedidos">
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-brand-100 bg-brand-50">
            <tr>
              <th className="px-4 py-3 font-semibold">ID</th>
              <th className="px-4 py-3 font-semibold">Cliente</th>
              <th className="hidden px-4 py-3 font-semibold sm:table-cell">
                Artículos
              </th>
              <th className="px-4 py-3 font-semibold">Total</th>
              <th className="px-4 py-3 font-semibold">Estado</th>
              <th className="hidden px-4 py-3 font-semibold md:table-cell">
                Fecha
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-100">
            {mockOrders.map((order) => (
              <tr key={order.id} className="hover:bg-brand-50/50">
                <td className="px-4 py-3 font-mono font-medium">{order.id}</td>
                <td className="px-4 py-3">{order.customer}</td>
                <td className="hidden px-4 py-3 sm:table-cell">{order.items}</td>
                <td className="px-4 py-3 font-semibold text-brand-500">
                  {formatPrice(order.total)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="hidden px-4 py-3 text-brand-muted md:table-cell">
                  {order.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
