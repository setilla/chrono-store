import { homeContent } from "@/constants/home";
import { ProductImage } from "@/components/ui/ProductImage";
import { ChevronDownIcon } from "@/components/icons/ChevronDownIcon";

export function BrandsSection() {
  return (
    <section id="brands" className="bg-black px-4 py-12 text-white md:px-[5%]">
      <p className="mb-4 flex items-center justify-center gap-4 text-[9px]">
        <i className="h-px w-28 bg-white/50" />
        Brands
        <i className="h-px w-28 bg-white/50" />
      </p>
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-5xl font-medium leading-[1.05] md:text-7xl">
          {homeContent.brands.title[0]}
          <br />
          {homeContent.brands.title[1]}
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <ul className="max-w-sm self-center">
            {homeContent.brands.items.map((brand) => (
              <li
                key={brand}
                className="flex cursor-pointer justify-between border-b border-white/60 py-3 text-sm"
              >
                {brand}
                <ChevronDownIcon size={10} />
              </li>
            ))}
          </ul>
          <ProductImage
            src="/images/1.jpg"
            alt="Classic watch from the featured brands"
            className="h-80"
          />
        </div>
      </div>
    </section>
  );
}
