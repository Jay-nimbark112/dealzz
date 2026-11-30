
import Link from "next/link";
import { ArrowRight, Flame, Sparkles } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";

export default function BestDeals() {
  return (
    <section className="py-14">

      {/* Heading */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">

        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-violet-400">
            <Flame size={17} className="text-cyan-400" />
            Deals you shouldn't miss
          </div>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Today's <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Best Deals</span>
          </h2>

          <p className="mt-3 text-sm text-slate-400">
            Handpicked products at amazing prices.
          </p>
        </div>

        <Link
          href="/deals"
          className="flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/20"
        >
          View All Deals <ArrowRight size={17} />
        </Link>

      </div>

      {/* Info strip */}
      <div className="mb-6 flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
        <Sparkles className="shrink-0 text-cyan-400" size={20} />
        <p className="text-sm text-slate-300">
          Discover products from multiple retailers and compare their prices.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </section>
  );
}
