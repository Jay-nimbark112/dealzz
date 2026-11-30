
import Navbar from "@/components/home/layout/Navbar";

const newsSections = [
    {
        category: "TECHNOLOGY",
        title: "Discover the latest in technology",
        description:
            "Explore new gadgets, smartphones, laptops, AI innovations, and technology updates. Stay informed about products and innovations changing the digital world.",
        image:
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=85",
        imageAlt: "Technology and computers",
    },
    {
        category: "SHOPPING TRENDS",
        title: "What's trending in online shopping?",
        description:
            "Discover popular products, emerging shopping trends, and interesting finds across different categories. Find out what people are buying and what's worth exploring.",
        image:
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85",
        imageAlt: "Modern shopping store",
    },
    {
        category: "DEALS & OFFERS",
        title: "Find better deals. Shop smarter.",
        description:
            "Explore exciting offers, product discounts, and shopping opportunities. Our goal is to help you discover products and compare prices before making a purchase.",
        image:
            "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200&q=85",
        imageAlt: "Online shopping and deals",
    },
];

export default function NewsPage() {
    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] text-white">
            <Navbar />

            <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-5 sm:py-12 lg:px-10 lg:py-16">
                {/* Page Heading */}
                <div className="mb-10 sm:mb-14">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5E65A] sm:text-xs">
                        DEALZZ JOURNAL
                    </p>

                    <h1 className="mt-3 text-3xl font-black sm:mt-4 sm:text-5xl">
                        News & <span className="text-[#A5E65A]">Updates.</span>
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-6 text-gray-400 sm:leading-7">
                        Technology, shopping trends, product launches, and the latest
                        updates from the world of deals.
                    </p>
                </div>

                {/* News Articles */}
                <div className="space-y-8 sm:space-y-12 lg:space-y-16">
                    {newsSections.map((item, index) => (
                        <article
                            key={item.category}
                            className="grid min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#181818] md:grid-cols-2"
                        >
                            {/* Article Image */}
                            <div
                                className={`relative min-h-[210px] overflow-hidden sm:min-h-[300px] lg:min-h-[380px] ${index % 2 === 1 ? "md:order-2" : ""
                                    }`}
                            >
                                <img
                                    src={item.image}
                                    alt={item.imageAlt}
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                />
                            </div>

                            {/* Article Content */}
                            <div
                                className={`flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-14 ${index % 2 === 1 ? "md:order-1" : ""
                                    }`}
                            >
                                <p className="text-[10px] font-bold tracking-[0.2em] text-[#A5E65A] sm:text-xs">
                                    {item.category}
                                </p>

                                <h2 className="mt-4 text-xl font-black leading-tight sm:mt-5 sm:text-2xl lg:text-4xl">
                                    {item.title}
                                </h2>

                                <p className="mt-4 text-sm leading-6 text-gray-400 sm:mt-5 sm:leading-7">
                                    {item.description}
                                </p>

                                <span className="mt-6 text-[10px] font-semibold uppercase tracking-wider text-gray-500 sm:mt-7 sm:text-xs">
                                    Dealzz Editorial
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
