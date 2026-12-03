import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeStorySection } from "@/components/sections/HomeStorySection";
import { LatestProductsSection } from "@/components/sections/LatestProductsSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { ProductDetailsSection } from "@/components/sections/ProductDetailsSection";
import { HomeSchema } from "@/components/schema/HomeSchema";

export function HomePage() {
  return (
    <main className="mx-auto max-w-[1440px] bg-[#fafafa] text-black transition-colors dark:bg-neutral-900 dark:text-neutral-100">
      <HomeSchema />
      <div className="mx-4 md:mx-[5%]"><Header /><HomeHero /><LatestProductsSection /><HomeStorySection /></div>
      <BrandsSection />
      <div className="mx-4 md:mx-[5%]"><ProductDetailsSection /><NewsletterSection /><Footer /></div>
    </main>
  );
}



