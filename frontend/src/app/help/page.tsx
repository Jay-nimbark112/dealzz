
"use client";

import Navbar from "@/components/home/layout/Navbar";
import { useState } from "react";
import {
    Search,
    ChevronDown,
    Mail,
    ShoppingBag,
    Heart,
    Tag,
} from "lucide-react";

const faqs = [
    {
        category: "Shopping",
        question: "What is Dealzz?",
        answer:
            "Dealzz is a product discovery and price comparison platform that helps you explore products and find shopping opportunities across retailers.",
    },
    {
        category: "Shopping",
        question: "How do I find a product?",
        answer:
            "Use the search bar at the top of the website or browse products through the available categories.",
    },
    {
        category: "Prices",
        question: "How does price comparison work?",
        answer:
            "Dealzz displays available product prices from retailers. Always check the retailer's website for the latest price, delivery charges, and availability.",
    },
    {
        category: "Prices",
        question: "Are the prices always accurate?",
        answer:
            "Prices and offers can change. Please verify the final price on the retailer's website before purchasing.",
    },
    {
        category: "Wishlist",
        question: "How can I save products?",
        answer:
            "Click the heart icon on a product to add it to your wishlist. You can access saved products from the Wishlist page.",
    },
    {
        category: "Wishlist",
        question: "Why did my wishlist disappear?",
        answer:
            "Currently, wishlist items are stored in your browser. Clearing browser data or switching devices may remove or hide saved items.",
    },
    {
        category: "Orders",
        question: "Can I purchase products directly from Dealzz?",
        answer:
            "Dealzz helps you discover products and compare prices. Purchases are completed on the retailer's website.",
    },
];

const helpCategories = [
    { icon: ShoppingBag, label: "Shopping" },
    { icon: Tag, label: "Prices & Deals" },
    { icon: Heart, label: "Wishlist" },
    { icon: Mail, label: "Support" },
];

export default function HelpPage() {
    const [search, setSearch] = useState("");
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const filteredFaqs = faqs.filter(
        (faq) =>
            faq.question.toLowerCase().includes(search.toLowerCase()) ||
            faq.answer.toLowerCase().includes(search.toLowerCase()) ||
            faq.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] text-white">
            <Navbar />

            {/* Header */}
            <section className="border-b border-white/10 bg-[#151D18] px-4 py-12 text-center sm:px-5 sm:py-16 lg:py-20">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5E65A] sm:text-xs">
                    DEALZZ SUPPORT
                </p>

                <h1 className="mt-4 text-3xl font-black sm:mt-5 sm:text-5xl">
                    How can we <span className="text-[#A5E65A]">help?</span>
                </h1>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-400 sm:leading-7">
                    Find answers to common questions about shopping, products,
                    price comparison, and your wishlist.
                </p>

                {/* Search */}
                <div className="mx-auto mt-7 flex w-full max-w-xl items-center rounded-xl border border-white/10 bg-[#111111] px-3 sm:mt-8 sm:px-4">
                    <Search size={19} className="shrink-0 text-gray-500" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setActiveIndex(null);
                        }}
                        placeholder="Search for help..."
                        aria-label="Search frequently asked questions"
                        className="min-w-0 w-full bg-transparent px-3 py-4 text-sm outline-none placeholder:text-gray-500"
                    />
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-4 py-10 sm:px-5 sm:py-14 lg:py-20">
                {/* Help Categories */}
                <div className="mb-10 grid grid-cols-2 gap-3 sm:mb-14 sm:gap-4 lg:grid-cols-4">
                    {helpCategories.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.label}
                                className="rounded-xl border border-white/10 bg-[#181818] p-4 transition-colors hover:border-[#A5E65A]/40 sm:p-5"
                            >
                                <Icon size={23} className="text-[#A5E65A]" />

                                <p className="mt-3 text-xs font-semibold sm:mt-4 sm:text-sm">
                                    {item.label}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* FAQ */}
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5E65A] sm:text-xs">
                        FREQUENTLY ASKED QUESTIONS
                    </p>

                    <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                        Common questions
                    </h2>

                    <div className="mt-6 space-y-3 sm:mt-8">
                        {filteredFaqs.map((faq, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <div
                                    key={faq.question}
                                    className="overflow-hidden rounded-xl border border-white/10 bg-[#181818]"
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() =>
                                            setActiveIndex(isOpen ? null : index)
                                        }
                                        className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-white/[0.02] sm:gap-4 sm:p-5"
                                    >
                                        <div className="min-w-0">
                                            <span className="text-[9px] font-bold uppercase tracking-wider text-[#A5E65A] sm:text-[10px]">
                                                {faq.category}
                                            </span>

                                            <p className="mt-1 text-sm font-semibold leading-6 sm:text-base">
                                                {faq.question}
                                            </p>
                                        </div>

                                        <ChevronDown
                                            size={19}
                                            className={`shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    {isOpen && (
                                        <div className="border-t border-white/10 px-4 py-4 sm:px-5">
                                            <p className="text-sm leading-7 text-gray-400">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {filteredFaqs.length === 0 && (
                            <p className="py-10 text-center text-sm text-gray-400">
                                No matching questions found.
                            </p>
                        )}
                    </div>
                </div>

                {/* Contact */}
                <div className="mt-12 rounded-2xl border border-white/10 bg-[#181818] p-6 text-center sm:mt-16 sm:p-12">
                    <Mail size={28} className="mx-auto text-[#A5E65A]" />

                    <h2 className="mt-5 text-xl font-bold sm:text-2xl">
                        Still need help?
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-gray-400">
                        Have a question? Contact our support team.
                    </p>

                    <a
                        href="mailto:support@dealzz.com"
                        className="mt-6 inline-flex w-full justify-center rounded-full bg-[#A5E65A] px-7 py-3 text-sm font-bold text-black transition hover:bg-white sm:w-auto"
                    >
                        Contact Support
                    </a>
                </div>
            </section>
        </main>
    );
}
