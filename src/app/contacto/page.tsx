import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos para pedidos, consultas o eventos corporativos.",
};

const contactInfo = [
  {
    icon: MapPin,
    label: "Dirección",
    value: "Calle Dulce 12, 28001 Madrid",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+34 600 123 456",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hola@sweetcandy.es",
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lun–Sáb 9:00 – 20:00",
  },
];

export default function ContactoPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Contacto"
          subtitle="Estamos aquí para ayudarte con pedidos, regalos y eventos."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <aside className="lg:col-span-2 space-y-6">
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex gap-4 rounded-2xl bg-white p-5 shadow-md shadow-black/5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-500">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-muted">{label}</p>
                  <p className="mt-1 font-medium text-brand-text">{value}</p>
                </div>
              </div>
            ))}
          </aside>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
