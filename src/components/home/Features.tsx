import { features } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Features() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="features-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          id="features-heading"
          title="¿Por qué elegirnos?"
          subtitle="Calidad, rapidez y un toque artesanal en cada pedido."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl bg-white p-8 text-center shadow-lg shadow-black/5 transition hover:-translate-y-1"
            >
              <span className="text-5xl" role="img" aria-hidden>
                {feature.icon}
              </span>
              <h3 className="mt-4 text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 text-brand-muted leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
