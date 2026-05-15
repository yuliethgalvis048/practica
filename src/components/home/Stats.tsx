import { stats } from "@/lib/data";

export function Stats() {
  return (
    <section className="bg-white py-16" aria-label="Estadísticas">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl bg-brand-50 p-8 text-center shadow-sm"
          >
            <p className="text-4xl font-extrabold text-brand-500">{stat.value}</p>
            <p className="mt-2 text-brand-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
