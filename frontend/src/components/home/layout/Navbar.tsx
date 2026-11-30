
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Search, Menu, X, Heart } from "lucide-react";

const categories = [
  "All",
  "Trending",
  "New",
  "Deals",
  "Electronics",
  "Men",
  "Women",
  "Kids",
  "Sneakers",
  "Shoes",
  "Apparel",
  "Accessories",
  "Collectibles",
  "More",
];

const navigationLinks = [
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
  { label: "Help", href: "/help" },
  { label: "Sell", href: "/sell" },
];

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const query = search.trim();

    if (query) {
      window.location.href = `/search?q=${encodeURIComponent(query)}`;
      setMobileOpen(false);
    }
  }

  function getCategoryHref(category: string) {
    return category === "All"
      ? "/"
      : `/category/${category.toLowerCase()}`;
  }

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-[#111111] text-white">
      {/* Main Navbar */}
      <div className="flex h-[64px] items-center gap-3 border-b border-white/20 px-4 sm:h-[76px] sm:gap-4 sm:px-5 lg:gap-7 lg:px-8">
        {/* Logo */}
        <Link href="/" className="shrink-0" onClick={closeMobileMenu}>
          <span className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            Deal<span className="text-[#A5E65A]">zz</span>
          </span>
        </Link>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="hidden h-[44px] min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#555] bg-[#222222] px-3 md:flex lg:h-[48px] lg:px-4"
        >
          <Search size={20} className="shrink-0 text-white" />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for products, brands, etc."
            aria-label="Search products"
            className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-400 lg:text-base"
          />

          <span className="hidden whitespace-nowrap text-sm font-semibold text-[#A5E65A] xl:block">
            ✦ Compare Prices
          </span>
        </form>

        {/* Desktop Navigation */}
        <nav className="ml-auto hidden shrink-0 items-center gap-3 lg:flex xl:gap-6">
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium transition hover:text-[#A5E65A] xl:text-base"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/login"
            className="whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-xs font-bold text-black transition hover:bg-[#A5E65A] xl:px-5 xl:py-3 xl:text-sm"
          >
            Sign Up | Login
          </Link>
        </nav>

        {/* Mobile and Tablet Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 lg:hidden">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-white/10"
          >
            <Heart size={21} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-white/10"
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile and Tablet Search */}
      <div className="border-b border-white/10 px-4 py-3 md:hidden">
        <form
          onSubmit={handleSearch}
          className="flex h-11 items-center gap-3 rounded-xl border border-[#555] bg-[#222222] px-3"
        >
          <Search size={19} className="shrink-0 text-gray-300" />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products, brands..."
            aria-label="Search products"
            className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-400"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="shrink-0 text-gray-400 hover:text-white"
            >
              <X size={17} />
            </button>
          )}
        </form>
      </div>

      {/* Category Navigation */}
      <div className="scrollbar-hide hidden h-[64px] items-center overflow-x-auto bg-[#242424] px-5 md:flex">
        <nav className="mx-auto flex h-full items-center gap-6 whitespace-nowrap">
          {categories.map((category) => (
            <Link
              key={category}
              href={getCategoryHref(category)}
              className={`flex h-full shrink-0 items-center border-b-[3px] px-0.5 text-[15px] font-semibold transition ${category === "Deals"
                  ? "border-transparent text-[#FF705F] hover:text-white"
                  : category === "All"
                    ? "border-white text-white"
                    : "border-transparent text-white hover:border-white hover:text-[#A5E65A]"
                }`}
            >
              {category}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Category Navigation */}
      <div className="scrollbar-hide flex h-[48px] items-center overflow-x-auto bg-[#242424] px-4 md:hidden">
        <nav className="flex h-full items-center gap-5 whitespace-nowrap">
          {categories.map((category) => (
            <Link
              key={category}
              href={getCategoryHref(category)}
              className={`flex h-full shrink-0 items-center border-b-2 text-xs font-semibold transition ${category === "Deals"
                  ? "border-transparent text-[#FF705F]"
                  : category === "All"
                    ? "border-white text-white"
                    : "border-transparent text-gray-300 hover:text-[#A5E65A]"
                }`}
            >
              {category}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#1B1B1B] p-5 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-x-5 gap-y-5">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="text-sm font-medium transition hover:text-[#A5E65A]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="text-sm font-semibold text-[#A5E65A]"
            >
              Sign Up | Login
            </Link>

            <Link
              href="/wishlist"
              onClick={closeMobileMenu}
              className="text-sm font-medium transition hover:text-[#A5E65A]"
            >
              My Wishlist
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
