
import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

export default function DealsPage() {
    const dealProducts = products
        .filter((product) => product.originalPrice > product.price)
        .sort(
            (a, b) =>
                (b.originalPrice - b.price) / b.originalPrice -
                (a.originalPrice - a.price) / a.originalPrice
        );

    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] text-white">
            <section className="mx-auto max-w-[1700px] px-4 py-6 sm:px-5 sm:py-8 lg:px-10">
                <Link
                    href="/"
                    className="inline-block text-sm text-gray-400 transition-colors hover:text-[#A5E65A]"
                >
                    ← Back to home
                </Link>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 sm:mt-7">
                    <h1 className="text-2xl font-bold sm:text-3xl">
                        Deals
                    </h1>

                    <p className="text-xs text-gray-400 sm:text-sm">
                        {dealProducts.length}{" "}
                        {dealProducts.length === 1 ? "deal available" : "deals available"}
                    </p>
                </div>

                {dealProducts.length > 0 ? (
                    <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-8 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                        {dealProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="flex min-h-[300px] flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[400px]">
                        <h2 className="text-lg font-semibold sm:text-xl">
                            No deals available right now
                        </h2>

                        <p className="mt-2 max-w-sm text-sm text-gray-400">
                            Check back later for exciting deals and better prices.
                        </p>

                        <Link
                            href="/"
                            className="mt-6 rounded-full bg-[#A5E65A] px-6 py-2.5 text-sm font-bold text-black transition-opacity hover:opacity-90"
                        >
                            Explore Products
                        </Link>
                    </div>
                )}
            </section>
        </main>
    );
}
