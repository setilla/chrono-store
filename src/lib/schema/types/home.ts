export type ProductSchemaInput = {
   name: string;
   description: string;
   image?: string;
   url: string;
   price: string;
   currency?: string;
   brand: string;
};
export type HomeSchemaInput = {
   siteUrl: string;
   siteName: string;
   description: string;
   products: ProductSchemaInput[];
};

