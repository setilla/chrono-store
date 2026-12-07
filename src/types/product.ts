export type Product = {
   id: string;
   name: string;
   brand: string;
   description: string;
   image: string;
   price: number;
   compareAtPrice: number;
   currency: string;
   featured?: boolean;
};

export type ProductPageResult = {
   products: Product[];
   page: number;
   limit: number;
   total: number;
   hasMore: boolean;
};

