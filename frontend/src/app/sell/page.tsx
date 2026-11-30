
import Link from "next/link";
import Navbar from "@/components/home/layout/Navbar";
import {
    Store,
    Megaphone,
    TrendingUp,
    Handshake,
    ArrowRight,
} from "lucide-react";

const benefits = [
    {
        icon: Store,
        title: "Showcase Your Products",
        description:
            "Get your products discovered by people actively exploring shopping options.",
    },
    {
        icon: TrendingUp,
        title: "Reach More Customers",
        description:
            "Increase product visibility and connect with a wider online shopping audience.",
    },
    {
        icon: Megaphone,
        title: "Promote Your Brand",
        description:
            "Explore promotional opportunities and brand collaborations with Dealzz.",
    },
];

export default function SellPage() {
    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] text-white">
            <Navbar />

            {/* Hero */}
            <section className="mx-auto grid max-w-[1500px] gap-8 px-4 py-12 sm:gap-10 sm:px-5 sm:py-16 md:grid-cols-2 md:items-center lg:px-10 lg:py-24">
                <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5E65A] sm:text-xs">
                        DEALZZ PARTNERS
                    </p>

                    <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
                        Grow your business.
                        <br />
                        Reach more <span className="text-[#A5E65A]">customers.</span>
                    </h1>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base">
                        Are you a brand, retailer, or seller? Partner with Dealzz to
                        showcase your products and explore new opportunities to reach
                        online shoppers.
                    </p>

                    <a
                        href="mailto:partners@dealzz.com?subject=Dealzz%20Partnership%20Enquiry"
                        className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white sm:mt-8 sm:px-7"
                    >
                        Become a Partner
                        <ArrowRight size={17} />
                    </a>
                </div>

                {/* Hero Image */}
                <div className="relative min-h-[220px] overflow-hidden rounded-2xl sm:min-h-[380px]">
                    <img
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=85"
                        alt="Business owner managing an online store"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>
            </section>

            {/* Benefits */}
            <section className="border-y border-white/10 bg-[#151D18]">
                <div className="mx-auto max-w-[1500px] px-4 py-12 sm:px-5 sm:py-16 lg:px-10 lg:py-20">
                    <div className="max-w-2xl">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5E65A] sm:text-xs">
                            WHY PARTNER WITH US
                        </p>

                        <h2 className="mt-4 text-2xl font-black leading-tight sm:text-4xl">
                            Make your products easier to discover.
                        </h2>
                    </div>

                    <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
                        {benefits.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-xl border border-white/10 bg-[#181818] p-5 transition-colors hover:border-[#A5E65A]/40 sm:p-7"
                                >
                                    <Icon size={28} className="text-[#A5E65A]" />

                                    <h3 className="mt-5 text-lg font-bold sm:mt-6 sm:text-xl">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-400">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Partnership */}
            <section className="mx-auto max-w-[1500px] px-4 py-12 sm:px-5 sm:py-16 lg:px-10 lg:py-20">
                <div className="grid gap-8 rounded-2xl border border-white/10 bg-[#181818] p-5 sm:gap-10 sm:p-8 md:grid-cols-2 md:items-center lg:p-14">
                    <div className="min-w-0">
                        <Handshake size={32} className="text-[#A5E65A]" />

                        <h2 className="mt-5 text-2xl font-black sm:text-3xl">
                            Let's work together.
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-gray-400">
                            Tell us about your business, products, or partnership idea.
                            Our team can explore how we can work together.
                        </p>
                    </div>

                    <div className="flex min-w-0 flex-col items-start md:items-end">
                        <p className="text-sm text-gray-400">
                            Interested in partnering with Dealzz?
                        </p>

                        <a
                            href="mailto:partners@dealzz.com?subject=Dealzz%20Partnership%20Enquiry"
                            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white sm:px-7"
                        >
                            Contact Us
                            <ArrowRight size={17} />
                        </a>
                    </div>
                </div>
            </section>

            {/* Back Link */}
            <div className="mx-auto max-w-[1500px] px-4 pb-8 sm:px-5 sm:pb-10 lg:px-10">
                <Link
                    href="/"
                    className="inline-block text-sm text-gray-400 transition hover:text-[#A5E65A]"
                >
                    ← Back to Dealzz
                </Link>
            </div>
        </main>
    );
}
