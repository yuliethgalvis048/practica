import Image from "next/image";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/data";
import { Button } from "@/components/ui/Button";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-black/5 transition hover:-translate-y-2">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-600">
          {product.category}
        </span>
      </div>
      <div className="p-6 sm:p-8">
        <h3 className="text-xl font-bold sm:text-2xl">{product.name}</h3>
        <p className="mt-3 text-brand-muted leading-relaxed line-clamp-2">
          {product.description}
        </p>
        <p className="mt-4 text-2xl font-bold text-brand-500">
          {formatPrice(product.price)}
        </p>
        <Button
          href="/contacto"
          variant="outline"
          size="sm"
          className="mt-5 w-full sm:w-auto"
        >
          Pedir ahora
        </Button>
      </div>
    </article>
  );
}
