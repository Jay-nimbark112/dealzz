
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

interface CategoryPageProps {
    params: Promise<{ slug: string }>;
}

export default async function CategoryPage({
    params,
}: CategoryPageProps) {
    const { slug } = await params;

    const categoryName = slug.replace(/-/g, " ");

    const results = products.filter(
        (product) =>
            product.category.toLowerCase() === categoryName.toLowerCase()
    );

    if (results.length === 0) {
        notFound();
    }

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

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 sm:mt-7">
                    <h1 className="text-2xl font-bold capitalize sm:text-3xl">
                        {categoryName}
                    </h1>

                    <p className="text-xs text-gray-400 sm:text-sm">
                        {results.length} {results.length === 1 ? "product" : "products"}
                    </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-8 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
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

                                <h2 className="mt-1 line-clamp-2 text-xs font-semibold transition-colors group-hover:text-[#A5E65A] sm:text-sm">
                                    {product.name}
                                </h2>

                                <p className="mt-2 text-xs font-bold sm:text-sm">
                                    {formatPrice(product.price)}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
