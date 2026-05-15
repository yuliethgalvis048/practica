import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Galería",
  description: "Galería visual de nuestros dulces y creaciones Sweet Candy.",
};

export default function GaleriaPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Galería dulce"
          subtitle="Un vistazo a nuestros productos, eventos y momentos especiales."
        />
        <GalleryGrid />
      </div>
    </div>
  );
}
