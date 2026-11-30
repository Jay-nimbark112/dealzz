
import Navbar from "@/components/home/layout/Navbar";
import PromoBanner from "@/components/home/PromoBanner";
import ProductGrid from "@/components/products/ProductGrid";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111]">
      <Navbar />
      <PromoBanner />
      <ProductGrid products={products} />
    </main>
  );
}
