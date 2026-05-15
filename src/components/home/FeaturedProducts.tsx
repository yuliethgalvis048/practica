import { products } from "@/lib/data";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-20 sm:py-28" aria-labelledby="products-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          id="products-heading"
          title="Dulces destacados"
          subtitle="Los favoritos de nuestros clientes, listos para endulzar tu día."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/productos" variant="outline" size="lg">
            Ver catálogo completo
          </Button>
        </div>
      </div>
    </section>
  );
}
