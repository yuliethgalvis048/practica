import Image from "next/image";
import { AdminShell } from "@/components/admin/AdminShell";
import { products, formatPrice } from "@/lib/data";

export default function AdminProductosPage() {
  return (
    <AdminShell title="Productos">
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-brand-100 bg-brand-50">
            <tr>
              <th className="px-4 py-3 font-semibold">Producto</th>
              <th className="hidden px-4 py-3 font-semibold sm:table-cell">
                Categoría
              </th>
              <th className="px-4 py-3 font-semibold">Precio</th>
              <th className="hidden px-4 py-3 font-semibold md:table-cell">
                Destacado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-brand-50/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <span className="font-medium">{product.name}</span>
                  </div>
                </td>
                <td className="hidden px-4 py-3 text-brand-muted sm:table-cell">
                  {product.category}
                </td>
                <td className="px-4 py-3 font-semibold text-brand-500">
                  {formatPrice(product.price)}
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  {product.featured ? (
                    <span className="rounded-full bg-brand-100 px-2 py-1 text-xs font-semibold text-brand-600">
                      Sí
                    </span>
                  ) : (
                    <span className="text-brand-muted">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
