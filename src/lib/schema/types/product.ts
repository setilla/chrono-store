export type ProductListSchemaInput = {
   siteUrl: string;
   siteName: string;
   description: string;
   products: Array<{ name: string; brand: string; image: string; url: string; price: number; currency: string }>;
};

export type ProductDetailSchemaInput = {
   siteUrl: string;
   name: string;
   description: string;
   image: string;
   url: string;
   price: number;
   currency: string;
   brand: string;
   availability?: string;
};

