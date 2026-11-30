
import {
  Smartphone,
  Laptop,
  Watch,
  Headphones,
  Shirt,
  Sparkles,
  Gamepad2,
  ShoppingBasket,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Mobiles", icon: Smartphone, color: "from-blue-500/20 to-cyan-500/5" },
  { name: "Laptops", icon: Laptop, color: "from-violet-500/20 to-purple-500/5" },
  { name: "Fashion", icon: Shirt, color: "from-pink-500/20 to-purple-500/5" },
  { name: "Audio", icon: Headphones, color: "from-cyan-500/20 to-blue-500/5" },
  { name: "Watches", icon: Watch, color: "from-indigo-500/20 to-blue-500/5" },
  { name: "Gaming", icon: Gamepad2, color: "from-purple-500/20 to-pink-500/5" },
  { name: "Beauty", icon: Sparkles, color: "from-fuchsia-500/20 to-violet-500/5" },
  { name: "More", icon: ShoppingBasket, color: "from-blue-500/20 to-indigo-500/5" },
];

export default function Categories() {
  return (
    <section className="py-12">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            Explore
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Shop by Category
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Find the best deals in your favourite categories.
          </p>
        </div>

        <Link
          href="/deals"
          className="hidden items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-violet-400 sm:flex"
        >
          View all <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              href={`/category/${category.name.toLowerCase()}`}
              key={category.name}
              className={`group rounded-2xl border border-slate-800 bg-gradient-to-br ${category.color} p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-950/30`}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#111A30] transition group-hover:border-violet-400/40 group-hover:bg-violet-500/20">
                <Icon size={26} className="text-violet-300 group-hover:text-cyan-300" />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-slate-200">
                {category.name}
              </h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
