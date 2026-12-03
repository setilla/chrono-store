import { homeContent } from "@/constants/home";
import { ActionPill } from "@/components/ui/ActionPill";
import { ProductImage } from "@/components/ui/ProductImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlusIcon } from "@/components/icons/PlusIcon";

const productImages = ["/images/watch_1.png", "/images/watch_2.png", "/images/watch_3.png"];

export function LatestProductsSection() {
  return (
    <section id="products" className="py-16"><SectionHeading>{homeContent.latest.title[0]}<br />{homeContent.latest.title[1]}</SectionHeading><div className="mt-12 grid gap-4 md:grid-cols-3">{homeContent.products.map((product, index) => <article key={product.name}><ProductImage src={productImages[index % productImages.length]} alt={`${product.name} wristwatch`} objectFit="contain" className="h-72 w-full" /><div className="mt-2 flex items-start justify-between text-sm"><span className="font-serif text-base">{product.name}</span><span className="text-right text-[10px]">{product.price}<br /><s className="text-black/40">{product.oldPrice}</s></span></div><button type="button" className="mt-2 flex w-full cursor-pointer justify-between bg-black px-6 py-3 text-[10px] text-white"><span />Add to cart<PlusIcon size={10} /></button></article>)}</div><div className="mt-8 text-center"><ActionPill>{homeContent.latest.cta}</ActionPill></div></section>
  );
}
