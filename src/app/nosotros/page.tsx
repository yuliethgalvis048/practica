import type { Metadata } from "next";
import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce la historia y el equipo detrás de Sweet Candy.",
};

const values = [
  {
    title: "Calidad artesanal",
    text: "Cada lote se elabora en pequeñas cantidades para garantizar frescura y sabor.",
  },
  {
    title: "Cercanía",
    text: "Somos un negocio local que conoce a sus clientes y cuida cada detalle.",
  },
  {
    title: "Alegría",
    text: "Creemos que un dulce puede transformar un día ordinario en uno memorable.",
  },
];

export default function NosotrosPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Nuestra historia"
          subtitle="Más de 15 años endulzando momentos en familia."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=900&auto=format&fit=crop"
              alt="Equipo preparando dulces en la tienda"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-5 text-brand-text leading-relaxed">
            <p>
              <strong className="text-brand-900">Sweet Candy</strong> nació con
              una idea sencilla: ofrecer dulces hechos con cariño, ingredientes
              seleccionados y presentación cuidada para regalar o disfrutar en
              casa.
            </p>
            <p>
              Hoy atendemos a familias, empresas y organizadores de eventos que
              buscan detalles únicos: desde cajas de chocolates hasta surtidos
              personalizados para bodas, cumpleaños y campañas corporativas.
            </p>
            <p>
              Nuestro equipo combina tradición repostera con diseño moderno para
              que cada pedido sea una experiencia tan dulce como el producto.
            </p>
            <Button href="/contacto">Trabaja con nosotros</Button>
          </div>
        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-3xl bg-white p-8 shadow-lg shadow-black/5"
            >
              <h3 className="text-xl font-bold text-brand-500">{value.title}</h3>
              <p className="mt-3 text-brand-muted leading-relaxed">{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
