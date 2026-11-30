
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";
import { Heart } from "lucide-react";

export default function WishlistPage() {
    const [savedProducts, setSavedProducts] = useState<string[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const updateWishlist = () => {
            try {
                const saved: string[] = JSON.parse(
                    localStorage.getItem("dealzz-wishlist") || "[]"
                );

                setSavedProducts(saved);
            } catch {
                setSavedProducts([]);
            }

            setLoaded(true);
        };

        updateWishlist();

        window.addEventListener("wishlist-updated", updateWishlist);
        window.addEventListener("storage", updateWishlist);

        return () => {
            window.removeEventListener("wishlist-updated", updateWishlist);
            window.removeEventListener("storage", updateWishlist);
        };
    }, []);

    const wishlistProducts = products.filter((product) =>
        savedProducts.includes(product.id)
    );

    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] px-4 py-6 text-white sm:px-5 sm:py-8 lg:px-10">
            <div className="mx-auto max-w-[1700px]">
                <Link
                    href="/"
                    className="inline-block text-sm text-gray-400 transition-colors hover:text-[#A5E65A]"
                >
                    ← Back to home
                </Link>

                <div className="mt-6 flex items-center gap-3 sm:mt-8">
                    <Heart
                        size={24}
                        className="shrink-0 text-[#A5E65A] sm:h-[26px] sm:w-[26px]"
                    />

                    <h1 className="text-2xl font-bold sm:text-3xl">
                        My Wishlist
                    </h1>
                </div>

                {!loaded ? (
                    <div className="flex min-h-[300px] items-center justify-center">
                        <p className="text-sm text-gray-400">
                            Loading wishlist...
                        </p>
                    </div>
                ) : wishlistProducts.length > 0 ? (
                    <>
                        <p className="mt-2 text-sm text-gray-400">
                            {wishlistProducts.length} saved{" "}
                            {wishlistProducts.length === 1 ? "product" : "products"}
                        </p>

                        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-8 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                            {wishlistProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="flex min-h-[350px] flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[400px]">
                        <Heart
                            size={44}
                            className="text-gray-600 sm:h-12 sm:w-12"
                        />

                        <h2 className="mt-5 text-lg font-semibold sm:text-xl">
                            Your wishlist is empty
                        </h2>

                        <p className="mt-2 max-w-sm text-sm text-gray-400">
                            Save products you love and find them here.
                        </p>

                        <Link
                            href="/"
                            className="mt-6 rounded-full bg-[#A5E65A] px-6 py-3 text-sm font-bold text-black transition hover:bg-white"
                        >
                            Explore Products
                        </Link>
                    </div>
                )}
            </div>
        </main>
    );
}
