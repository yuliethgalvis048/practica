import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden pt-24">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=1400&auto=format&fit=crop"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-white/75" aria-hidden />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="text-center lg:text-left">
          <p className="mb-4 inline-block rounded-full bg-brand-100 px-4 py-1 text-sm font-semibold text-brand-600">
            Dulces artesanales desde 2011
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            El mundo más{" "}
            <span className="text-brand-500">dulce</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-brand-text sm:text-xl">
            Descubre chocolates, gomitas, cupcakes y dulces increíbles
            preparados para alegrar tus días. Ideal para familias, regalos y
            celebraciones.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button href="/productos" size="lg">
              Ver dulces
            </Button>
            <Button href="/contacto" size="lg" variant="secondary">
              Contactar
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
          <div className="absolute -inset-4 rounded-[2rem] bg-brand-200/50 blur-2xl" aria-hidden />
          <Image
            src="https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?q=80&w=800&auto=format&fit=crop"
            alt="Selección de gomitas y dulces coloridos"
            width={600}
            height={600}
            className="relative rounded-[2rem] object-cover shadow-2xl shadow-brand-500/20"
            priority
          />
        </div>
      </div>
    </section>
  );
}
