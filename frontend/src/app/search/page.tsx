
import Link from "next/link";
import { products } from "@/data/products";

interface SearchPageProps {
    searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({
    searchParams,
}: SearchPageProps) {
    const { q = "" } = await searchParams;
    const query = q.trim().toLowerCase();

    const results = query
        ? products.filter((product) =>
            [product.name, product.brand, product.category].some((value) =>
                value.toLowerCase().includes(query)
            )
        )
        : [];

    const formatPrice = (price: number) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(price);

    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] px-4 py-6 text-white sm:px-5 sm:py-8 lg:px-10">
            <div className="mx-auto max-w-[1700px]">
                <Link
                    href="/"
                    className="inline-block text-sm text-gray-400 transition-colors hover:text-[#A5E65A]"
                >
                    ← Back to home
                </Link>

                <h1 className="mt-6 text-2xl font-bold sm:mt-7 sm:text-3xl">
                    Search Results
                </h1>

                <p className="mt-2 break-words text-sm text-gray-400">
                    {query
                        ? `Results for "${q}"`
                        : "Enter a product or brand in the search bar."}
                </p>

                {results.length > 0 ? (
                    <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-8 sm:gap-x-4 sm:gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                        {results.map((product) => (
                            <Link
                                key={product.id}
                                href={`/product/${product.slug}`}
                                className="group min-w-0"
                            >
                                <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#191919] p-2 sm:p-3">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>

                                <div className="px-1 pt-2 sm:pt-3">
                                    <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-gray-400 sm:text-xs">
                                        {product.brand}
                                    </p>

                                    <h2 className="mt-1 line-clamp-2 text-xs font-semibold text-white transition-colors group-hover:text-[#A5E65A] sm:text-sm">
                                        {product.name}
                                    </h2>

                                    <p className="mt-2 text-xs font-bold sm:text-sm">
                                        {formatPrice(product.price)}
                                    </p>

                                    <p className="mt-1 truncate text-[10px] text-gray-500 sm:text-xs">
                                        Available at {product.retailer}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="flex min-h-[300px] flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[400px]">
                        <h2 className="text-lg font-semibold sm:text-xl">
                            {query ? "No products found" : "Start searching"}
                        </h2>

                        <p className="mt-2 max-w-sm text-sm text-gray-400">
                            {query
                                ? "Try another product name or brand."
                                : "Search for electronics, shoes, fashion and more."}
                        </p>

                        <Link
                            href="/"
                            className="mt-6 rounded-full bg-[#A5E65A] px-6 py-2.5 text-sm font-bold text-black transition-opacity hover:opacity-90"
                        >
                            Explore Products
                        </Link>
                    </div>
                )}
            </div>
        </main>
    );
}
