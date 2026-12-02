import Link from "next/link";
import { ProductCard } from "@/components/storefront/ProductCard";
import { createClient } from "@/lib/supabase/server";
import { BUSINESS } from "@/lib/constants";
import { getCurrentBatch } from "@/lib/batches";
import { BatchBanner } from "@/components/storefront/BatchBanner";
import { shuffle } from "@/lib/shuffle";

export default async function HomePage() {
  const supabase = await createClient();
  const batch = await getCurrentBatch(supabase);

  // 8 random products on every visit, so older products stay in view
  const { data: idRows } = await supabase.from("products").select("id").eq("status", "active");
  const pickedIds = shuffle((idRows ?? []).map((row) => row.id as string)).slice(0, 8);

  const { data: found } =
    pickedIds.length > 0
      ? await supabase
          .from("products")
          .select("id, slug, name, price, moq, product_images(image_url, sort_order), product_colors(image_url, sort_order)")
          .in("id", pickedIds)
      : { data: [] as any[] };

  const byId = new Map(((found ?? []) as any[]).map((product) => [product.id, product]));
  const featuredProducts = pickedIds.map((id) => byId.get(id)).filter(Boolean);

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-6">
        <BatchBanner batch={batch} />
      </div>

      <section className="border-b border-navy-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-24 grid md:grid-cols-2 gap-8 md:gap-10 items-center">
          <div>
            <p className="text-turquoise-dark text-sm font-medium mb-3">{BUSINESS.tagline}</p>
            <h1 className="font-display text-4xl md:text-5xl text-navy-900 leading-tight">
              Quality goods, sourced from China and beyond, delivered to Ghana.
            </h1>
            <p className="text-navy-500 mt-4 max-w-md">
              Fashion, electronics, home items, and more — order what you need and we handle the sourcing and importation.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-6 bg-navy-800 text-white px-6 py-3 rounded text-sm font-medium hover:bg-navy-700 transition"
            >
              Browse products
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {BUSINESS.categories.slice(0, 4).map((cat) => (
              <div key={cat} className="bg-canvas border border-navy-100 rounded p-4">
                <p className="text-sm text-navy-700">{cat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl text-navy-900">Featured products</h2>
          <Link href="/shop" className="text-sm text-ocean hover:underline">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product: any) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
