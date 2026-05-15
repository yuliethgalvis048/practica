import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Features } from "@/components/home/Features";
import { Stats } from "@/components/home/Stats";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Features />
      <Stats />
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          ¿Listo para algo dulce?
        </h2>
        <p className="mt-4 text-lg text-brand-muted">
          Cuéntanos qué necesitas y prepararemos tu pedido con cariño.
        </p>
        <Button href="/contacto" size="lg" className="mt-8">
          Escríbenos
        </Button>
      </section>
    </>
  );
}
