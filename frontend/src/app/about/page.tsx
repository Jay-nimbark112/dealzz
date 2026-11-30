
import Link from "next/link";
import Navbar from "@/components/home/layout/Navbar";
import { Target, Search, Heart, TrendingUp } from "lucide-react";

const features = [
    {
        icon: Search,
        title: "Discover Products",
        description:
            "Explore products across different categories and discover items worth buying.",
    },
    {
        icon: TrendingUp,
        title: "Compare Prices",
        description:
            "Find product prices from different retailers and make informed shopping decisions.",
    },
    {
        icon: Heart,
        title: "Save Your Favorites",
        description:
            "Keep your favourite products together and easily find them whenever you need.",
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] text-white">
            <Navbar />

            {/* Hero */}
            <section className="mx-auto max-w-[1500px] px-4 py-12 sm:px-5 sm:py-16 lg:px-10 lg:py-24">
                <div className="max-w-4xl">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5E65A] sm:text-xs">
                        ABOUT DEALZZ
                    </p>

                    <h1 className="mt-5 text-3xl font-black leading-tight sm:mt-6 sm:text-5xl lg:text-7xl">
                        Shopping smarter
                        <br />
                        starts <span className="text-[#A5E65A]">here.</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:mt-7 sm:text-base sm:leading-8">
                        Dealzz is a product discovery and price comparison platform
                        designed to make online shopping easier. Discover products,
                        explore different retailers, and find deals in one place.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="border-y border-white/10 bg-[#151D18]">
                <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-12 sm:gap-10 sm:px-5 sm:py-16 md:grid-cols-2 md:items-center lg:px-10 lg:py-20">
                    <div>
                        <div className="flex items-center gap-2 text-[#A5E65A]">
                            <Target size={21} className="shrink-0" />

                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] sm:text-xs">
                                OUR MISSION
                            </p>
                        </div>

                        <h2 className="mt-5 text-2xl font-black leading-tight sm:text-4xl">
                            Make every shopping decision better.
                        </h2>
                    </div>

                    <p className="text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                        Finding the right product at the right price shouldn't be
                        complicated. We want to bring product discovery, useful
                        information, and shopping opportunities together in one
                        convenient destination.
                    </p>
                </div>
            </section>

            {/* What We Do */}
            <section className="mx-auto max-w-[1500px] px-4 py-12 sm:px-5 sm:py-16 lg:px-10 lg:py-20">
                <div className="mb-8 sm:mb-10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5E65A] sm:text-xs">
                        WHAT WE DO
                    </p>

                    <h2 className="mt-4 text-2xl font-black sm:text-4xl">
                        Everything starts with discovery.
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="rounded-xl border border-white/10 bg-[#181818] p-5 transition-colors hover:border-[#A5E65A]/50 sm:p-7"
                            >
                                <Icon size={28} className="text-[#A5E65A]" />

                                <h3 className="mt-5 text-lg font-bold sm:mt-6 sm:text-xl">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-400">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Closing */}
            <section className="mx-auto max-w-[1500px] px-4 pb-12 sm:px-5 sm:pb-16 lg:px-10">
                <div className="rounded-2xl bg-[#A5E65A] px-5 py-10 text-center text-black sm:px-12 sm:py-12">
                    <h2 className="text-2xl font-black leading-tight sm:text-4xl">
                        Discover. Compare. Shop smarter.
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-black/70">
                        Explore products and discover what Dealzz has to offer.
                    </p>

                    <Link
                        href="/"
                        className="mt-6 inline-block rounded-full bg-black px-7 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-black sm:mt-7"
                    >
                        Explore Products
                    </Link>
                </div>
            </section>
        </main>
    );
}
