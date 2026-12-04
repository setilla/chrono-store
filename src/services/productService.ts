import type { ProductPageResult } from '@/types/product';

export const productService = {
   async getProducts(query: URLSearchParams): Promise<ProductPageResult> {
      const response = await fetch(`/api/products?${query.toString()}`);
      if (!response.ok) throw new Error('Products could not be loaded.');
      return (await response.json()) as ProductPageResult;
   },
};
