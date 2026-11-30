
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  TrendingUp,
  Sparkles,
  Search,
  ShoppingBag,
  Clock,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#080B18] px-5 py-20 text-white md:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <div>

          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <Sparkles size={16} className="text-cyan-400" />
            Your Ultimate Deal Destination
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          </div>

          {/* Heading */}
          <h1 className="max-w-2xl text-5xl font-black leading-[1.1] tracking-tight md:text-7xl">
            Smart Shopping.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Insane Savings.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
            Discover handpicked deals, compare prices and never miss
            upcoming sales from Amazon, Flipkart and Myntra.
            Everything you need to shop smarter.
          </p>

          {/* Search */}
          <div className="mt-9 flex max-w-xl items-center rounded-2xl border border-indigo-400/20 bg-[#111A30] p-2 shadow-2xl shadow-violet-950/20 transition focus-within:border-violet-500/60">
            <Search className="ml-3 shrink-0 text-slate-400" size={21} />

            <input
              type="text"
              placeholder="Search products, brands..."
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500"
            />

            <button className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-bold transition hover:brightness-125">
              Search
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap gap-4">

            <Link
              href="/deals"
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-4 font-bold shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 hover:shadow-violet-700/30"
            >
              <Zap size={19} />
              Explore Best Deals
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>

            <Link
              href="/upcoming-sales"
              className="flex items-center gap-2 rounded-xl border border-slate-700 bg-white/5 px-7 py-4 font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
            >
              <Clock size={18} className="text-cyan-400" />
              Upcoming Sales
            </Link>

          </div>

          {/* Retailers */}
          <div className="mt-10 border-t border-slate-800 pt-7">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Discover deals across
            </p>

            <div className="flex flex-wrap gap-3">
              {["Amazon", "Flipkart", "Myntra"].map((brand) => (
                <span
                  key={brand}
                  className="rounded-lg border border-slate-700 bg-[#111A30] px-4 py-2 text-sm font-semibold text-slate-300"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-lg">

          {/* Main Glow */}
          <div className="absolute inset-10 rounded-full bg-violet-600/20 blur-[100px]" />

          {/* Main Card */}
          <div className="relative rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-[#182344] via-[#111A30] to-[#0B1020] p-7 shadow-2xl shadow-violet-950/40 md:p-9">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Dealzz Intelligence</p>
                <h2 className="mt-1 text-xl font-bold">Top Deal Finder</h2>
              </div>

              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3">
                <TrendingUp className="text-cyan-400" size={24} />
              </div>
            </div>

            {/* Product Visual */}
            <div className="my-8 flex aspect-[5/3] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-blue-500/10 to-cyan-500/10">
              <div className="relative flex flex-col items-center">
                <div className="absolute h-36 w-36 rounded-full bg-violet-500/30 blur-3xl" />
                <ShoppingBag size={100} strokeWidth={1} className="relative text-violet-300 drop-shadow-[0_0_25px_rgba(139,92,246,0.6)]" />
                <span className="relative mt-4 text-sm font-semibold tracking-[0.25em] text-cyan-300">
                  SMART DEALS
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-slate-400">Retailers</p>
                <p className="mt-2 text-2xl font-black text-white">03+</p>
                <p className="mt-1 text-xs text-cyan-400">Compare prices</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-slate-400">Deal Discovery</p>
                <p className="mt-2 text-2xl font-black text-white">24/7</p>
                <p className="mt-1 text-xs text-violet-400">Find better prices</p>
              </div>

            </div>

          </div>

          {/* Floating Badge */}
          <div className="absolute -right-4 top-16 rounded-2xl border border-cyan-400/20 bg-[#111A30] p-4 shadow-xl shadow-cyan-950/30 sm:-right-8">
            <div className="flex items-center gap-2">
              <Zap size={18} className="text-cyan-400" />
              <span className="text-sm font-bold text-white">Deal Discovery</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">Compare. Discover. Save.</p>
          </div>

          {/* Floating Bottom Badge */}
          <div className="absolute -bottom-5 -left-3 rounded-xl border border-violet-400/20 bg-[#151B35] px-5 py-3 shadow-xl sm:-left-8">
            <p className="text-xs text-slate-400">Your shopping companion</p>
            <p className="mt-1 font-bold text-violet-300">Powered by Dealzz</p>
          </div>

        </div>

      </div>
    </section>
  );
}
