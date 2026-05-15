import type { Metadata } from "next";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Dulces",
  description: "Catálogo completo de dulces artesanales Sweet Candy.",
};

export default function ProductosPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Nuestros dulces"
          subtitle="Explora chocolates, gomitas, repostería y surtidos para cada ocasión."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
