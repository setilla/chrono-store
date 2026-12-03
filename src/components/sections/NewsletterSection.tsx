import { homeContent } from "@/constants/home";
import { ChevronRightIcon } from "@/components/icons/ChevronRightIcon";
import { ProductImage } from "@/components/ui/ProductImage";

export function NewsletterSection() {
  return (
    <section className="grid gap-6 bg-black p-8 text-white md:grid-cols-2"><div><h2 className="text-5xl font-medium leading-[1.05] md:text-6xl">{homeContent.newsletter.title[0]}<br />{homeContent.newsletter.title[1]}</h2><form className="mt-8 flex gap-2"><input type="email" aria-label="Email address" placeholder={homeContent.newsletter.placeholder} className="flex-1 rounded-full border border-white/40 bg-transparent px-5 py-3 text-[10px] placeholder:text-white" /><button type="submit" className="cursor-pointer rounded-full bg-white px-5 text-[10px] text-black">{homeContent.newsletter.cta}<ChevronRightIcon className="ml-2 inline" size={10} /></button></form></div><div><p className="text-[8px] text-white/60 md:max-w-xs">{homeContent.newsletter.description}</p><ProductImage src="/images/6-without-bg.jpg" alt="Watch detail beside the newsletter" className="mt-4 h-40" /></div></section>
  );
}
