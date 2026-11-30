
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, ExternalLink } from "lucide-react";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  price: number;
  originalPrice: number;
  retailer: string;
}

interface ProductCardProps {
  product: Product;
  onWishlistChange?: () => void;
}

export default function ProductCard({
  product,
  onWishlistChange,
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);

  // Sync wishlist state
  useEffect(() => {
    const updateWishlist = () => {
      try {
        const saved: string[] = JSON.parse(
          localStorage.getItem("dealzz-wishlist") || "[]"
        );

        setWishlisted(saved.includes(product.id));
      } catch {
        setWishlisted(false);
      }
    };

    updateWishlist();

    window.addEventListener("wishlist-updated", updateWishlist);
    window.addEventListener("storage", updateWishlist);

    return () => {
      window.removeEventListener("wishlist-updated", updateWishlist);
      window.removeEventListener("storage", updateWishlist);
    };
  }, [product.id]);

  // Toggle wishlist
  const toggleWishlist = () => {
    try {
      const saved: string[] = JSON.parse(
        localStorage.getItem("dealzz-wishlist") || "[]"
      );

      const updated = saved.includes(product.id)
        ? saved.filter((id) => id !== product.id)
        : [...saved, product.id];

      localStorage.setItem("dealzz-wishlist", JSON.stringify(updated));

      setWishlisted(updated.includes(product.id));

      window.dispatchEvent(new Event("wishlist-updated"));

      onWishlistChange?.();
    } catch (error) {
      console.error("Wishlist update failed:", error);
    }
  };

  // Calculate discount
  const discount =
    product.originalPrice > product.price
      ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
        100
      )
      : 0;

  // Format INR price
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <article className="group min-w-0">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-[#181818] sm:rounded-2xl">
        <Link
          href={`/product/${product.slug}`}
          className="flex h-full w-full items-center justify-center p-3 sm:p-5 lg:p-7"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
          />
        </Link>

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-md bg-[#A5E65A] px-2 py-1 text-[9px] font-extrabold text-black sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10px]">
            {discount}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={toggleWishlist}
          aria-label={
            wishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={wishlisted}
          className={`absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full shadow-lg transition-all duration-200 hover:scale-110 sm:right-3 sm:top-3 sm:h-9 sm:w-9 ${wishlisted
              ? "bg-[#A5E65A] text-black"
              : "bg-black/60 text-white backdrop-blur-md hover:bg-white hover:text-black"
            }`}
        >
          <Heart
            size={17}
            fill={wishlisted ? "currentColor" : "none"}
            strokeWidth={2}
          />
        </button>

        {/* View Product Button */}
        <Link
          href={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute bottom-2 right-2 hidden h-9 w-9 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition-all duration-300 hover:bg-[#A5E65A] group-hover:opacity-100 sm:flex sm:bottom-3 sm:right-3"
        >
          <ExternalLink size={16} />
        </Link>
      </div>

      {/* Product Information */}
      <div className="min-w-0 px-0.5 pt-2.5 sm:px-1 sm:pt-3">
        {/* Brand */}
        <p className="truncate text-[9px] font-bold uppercase tracking-[0.12em] text-gray-500 sm:text-[10px] sm:tracking-[0.15em]">
          {product.brand}
        </p>

        {/* Product Name */}
        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 min-h-10 break-words text-xs font-semibold leading-5 text-white transition-colors group-hover:text-[#A5E65A] sm:text-sm">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mt-2 flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 sm:gap-x-2">
          <span className="text-sm font-extrabold text-white sm:text-base">
            {formatPrice(product.price)}
          </span>

          {discount > 0 && (
            <span className="text-[10px] text-gray-500 line-through sm:text-xs">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Retailer */}
        <div className="mt-3 flex min-w-0 flex-wrap items-center justify-between gap-1 border-t border-[#292929] pt-2.5">
          <span className="min-w-0 text-[10px] text-gray-500 sm:text-[11px]">
            Available at{" "}
            <span className="font-semibold text-gray-300">
              {product.retailer}
            </span>
          </span>

          <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-[#A5E65A] sm:text-[10px]">
            Best Price
          </span>
        </div>
      </div>
    </article>
  );
}
