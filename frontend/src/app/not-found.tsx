
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#111111] px-4 py-10 text-center text-white sm:px-5">
      <h1 className="text-7xl font-black leading-none text-[#A5E65A] sm:text-8xl">
        404
      </h1>

      <h2 className="mt-5 text-xl font-bold sm:text-2xl">
        Product Not Found
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-gray-400 sm:leading-7">
        Sorry, we couldn't find the product you're looking for.
      </p>

      <Link
        href="/"
        className="mt-7 inline-flex items-center justify-center rounded-full bg-[#A5E65A] px-7 py-3 text-sm font-bold text-black transition hover:bg-white"
      >
        Back to Dealzz
      </Link>
    </main>
  );
}
