import Image from "next/image";
import { galleryImages } from "@/lib/data";

export function GalleryGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {galleryImages.map((image) => (
        <div
          key={image.src}
          className="group relative aspect-square overflow-hidden rounded-3xl shadow-lg"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ))}
    </div>
  );
}
