
import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const discount =
    product.originalPrice > product.price
      ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
        100
      )
      : 0;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] px-4 py-5 text-white sm:px-5 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Link
          href="/"
          className="mb-6 inline-block text-sm text-gray-400 transition-colors hover:text-[#A5E65A] sm:mb-8"
        >
          ← Back to products
        </Link>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
          {/* Product Image */}
          <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-[#191919] p-5 sm:p-8 md:p-6">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex min-w-0 flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 sm:text-sm">
              {product.brand}
            </p>

            <h1 className="mt-2 break-words text-2xl font-bold leading-tight sm:mt-3 sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm text-gray-400">
              Category: {product.category}
            </p>

            {/* Price */}
            <div className="mt-6 sm:mt-8">
              <p className="text-sm text-gray-400">
                Best available price
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-2xl font-bold sm:text-3xl">
                  {formatPrice(product.price)}
                </span>

                {product.originalPrice > product.price && (
                  <span className="text-base text-gray-500 line-through sm:text-lg">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              {discount > 0 && (
                <p className="mt-2 text-sm font-semibold text-[#A5E65A]">
                  Save {discount}%
                </p>
              )}
            </div>

            {/* Retailer */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#191919] p-4 sm:mt-8 sm:p-5">
              <p className="text-sm text-gray-400">
                Available at
              </p>

              <p className="mt-2 text-lg font-semibold">
                {product.retailer}
              </p>

              <button
                type="button"
                disabled
                className="mt-5 w-full cursor-not-allowed rounded-full bg-[#A5E65A] px-5 py-3 text-sm font-bold text-black opacity-60 sm:text-base"
              >
                Buy Now — Coming Soon
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
