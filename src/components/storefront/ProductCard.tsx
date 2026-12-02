import Link from "next/link";
import Image from "next/image";
import { HiOutlineClock } from "react-icons/hi";

type Product = {
  slug: string;
  name: string;
  price: number;
  moq?: number | null;
  product_images: { image_url: string; sort_order: number }[];
  product_colors?: { image_url: string; sort_order: number }[];
};

export function ProductCard({ product }: { product: Product }) {
  const productImage = [...(product.product_images ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0];

  const fallbackColorImage = !productImage
    ? [...(product.product_colors ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0]
    : undefined;

  const displayImage = productImage?.image_url ?? fallbackColorImage?.image_url;
  const moq = Number(product.moq ?? 1);

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-square bg-white border border-navy-100 overflow-hidden">
        {displayImage ? (
          <Image
            src={displayImage}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full bg-navy-50" />
        )}
        <span className="absolute top-2 left-2 bg-turquoise-dark text-white text-[11px] px-2 py-1 rounded flex items-center gap-1">
          <HiOutlineClock className="w-3.5 h-3.5" />
          Preorder
        </span>
      </div>
      <div className="mt-2">
        <p className="text-sm text-navy-900 leading-snug">{product.name}</p>
        <p className="text-sm text-navy-500 mt-0.5">GH₵{product.price}</p>
        {moq > 1 && (
          <span className="mt-1.5 inline-block rounded bg-navy-50 px-2 py-0.5 text-[11px] font-medium text-navy-600">
            Min. order: {moq}
          </span>
        )}
      </div>
    </Link>
  );
}
