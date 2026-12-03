import { siteConfig } from "@/config/site";
import { homeContent } from "@/constants/home";
import { createHomeSchema } from "@/lib/schema/home";
import { JsonLD } from "@/components/schema/JsonLD";

export function HomeSchema() {
  const schema = createHomeSchema({ siteUrl: siteConfig.url, siteName: siteConfig.name, description: siteConfig.description, products: homeContent.products.map((product) => ({ name: product.name, description: homeContent.detail.description, url: siteConfig.url + "/#products", price: product.schemaPrice, brand: product.brand })) });
  return <JsonLD data={schema} />;
}


