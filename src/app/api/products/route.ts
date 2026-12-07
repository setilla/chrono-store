import { NextResponse } from 'next/server';
import { refreshHome } from '@/lib/data/revalidate';
import { readStore, writeStore, type Product } from '@/lib/data/store';

export async function GET(request: Request) {
   const { searchParams } = new URL(request.url);
   const page = Math.max(1, Number(searchParams.get('page')) || 1);
   const limit = Math.min(24, Math.max(1, Number(searchParams.get('limit')) || 9));
   const query = searchParams.get('q')?.trim().toLowerCase();
   const brand = searchParams.get('brand')?.trim().toLowerCase();
   const minPrice = Number(searchParams.get('minPrice')) || 0;
   const maxPrice = Number(searchParams.get('maxPrice')) || Number.POSITIVE_INFINITY;
   const products = (await readStore()).products.filter(
      (product) =>
         (!query || `${product.name} ${product.brand}`.toLowerCase().includes(query)) &&
         (!brand || product.brand.toLowerCase() === brand) &&
         product.price >= minPrice &&
         product.price <= maxPrice
   );
   const start = (page - 1) * limit;
   return NextResponse.json({
      products: products.slice(start, start + limit),
      page,
      limit,
      total: products.length,
      hasMore: start + limit < products.length,
   });
}
export async function POST(request: Request) {
   const body = (await request.json().catch(() => null)) as Partial<Product> | null;
   if (!body?.name || !body.brand || typeof body.price !== 'number')
      return NextResponse.json({ error: 'name, brand and numeric price are required' }, { status: 400 });
   const store = await readStore();
   const product: Product = {
      id: body.id ?? crypto.randomUUID(),
      name: body.name,
      brand: body.brand,
      price: body.price,
      compareAtPrice: body.compareAtPrice ?? body.price,
      currency: body.currency ?? 'USD',
      description: body.description ?? `${body.brand} ${body.name}`,
      image:
         body.image ?? 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=80',
      featured: body.featured,
   };
   if (store.products.some((item) => item.id === product.id))
      return NextResponse.json({ error: 'Product id already exists' }, { status: 409 });
   store.products.push(product);
   await writeStore(store);
   refreshHome();
   return NextResponse.json(product, { status: 201 });
}

