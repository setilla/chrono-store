import { homeContent } from "@/constants/home";
import { ProductImage } from "@/components/ui/ProductImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLeftIcon } from "@/components/icons/ArrowLeftIcon";
import { ArrowRightIcon } from "@/components/icons/ArrowRightIcon";
import { MinusIcon } from "@/components/icons/MinusIcon";
import { PlusIcon } from "@/components/icons/PlusIcon";
import { Stars } from "@/components/icons/Stars";

export function ProductDetailsSection() {
  return (
    <section className="py-16">
      <SectionHeading>
        {homeContent.detail.title[0]}
        <br />
        {homeContent.detail.title[1]}
      </SectionHeading>
      <div className="mt-12 grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <div className="relative">
          <ProductImage
            src="/images/6-without-bg.jpg"
            alt="Omega Sense featured product"
            priority
            objectFit="contain"
            className="h-80"
          />
          <button
            type="button"
            aria-label="Previous image"
            className="absolute left-0 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white"
          >
            <ArrowLeftIcon size={14} />
          </button>
          <button
            type="button"
            aria-label="Next image"
            className="absolute right-0 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white"
          >
            <ArrowRightIcon size={14} />
          </button>
        </div>
        <div className="bg-white p-6 text-[10px] dark:bg-neutral-800">
          <div className="flex justify-between">
            <span className="font-serif text-lg">
              {homeContent.detail.brand}
            </span>
            <span className="text-right">
              <Stars size={8} />
              <br />
              {homeContent.detail.rating}
            </span>
          </div>
          <p className="mt-2 text-lg font-semibold">
            {homeContent.detail.price}{" "}
            <s className="text-[10px] font-normal text-black/40">
              {homeContent.detail.oldPrice}
            </s>
          </p>
          <p className="mt-6 text-black/60 dark:text-white/60">
            {homeContent.detail.description}
          </p>
          <div className="mt-16 flex gap-2">
            <div className="flex flex-1 justify-between border px-4 py-2">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="cursor-pointer"
              >
                <MinusIcon size={9} />
              </button>
              <span>01</span>
              <button
                type="button"
                aria-label="Increase quantity"
                className="cursor-pointer"
              >
                <PlusIcon size={9} />
              </button>
            </div>
            <button
              type="button"
              className="flex flex-1 cursor-pointer justify-between border px-4 py-2"
            >
              <span>Add to cart</span>
              <PlusIcon size={9} />
            </button>
          </div>
          <button
            type="button"
            className="mt-2 w-full cursor-pointer bg-black py-3 text-white"
          >
            Buy Now
          </button>
        </div>
      </div>
    </section>
  );
}
