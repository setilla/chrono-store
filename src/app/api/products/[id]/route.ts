import { NextResponse } from 'next/server';
import { refreshHome } from '@/lib/data/revalidate';
import { readStore, writeStore, type Product } from '@/lib/data/store';
type Context = { params: Promise<{ id: string }> };
export async function GET(_request: Request, { params }: Context) {
   const { id } = await params;
   const product = (await readStore()).products.find((item) => item.id === id);
   return product ? NextResponse.json(product) : NextResponse.json({ error: 'Product not found' }, { status: 404 });
}
export async function PUT(request: Request, { params }: Context) {
   return update(request, params, false);
}
export async function PATCH(request: Request, { params }: Context) {
   return update(request, params, true);
}
async function update(request: Request, params: Context['params'], partial: boolean) {
   const { id } = await params;
   const body = (await request.json().catch(() => null)) as Partial<Product> | null;
   if (!body || (!partial && (!body.name || !body.brand || typeof body.price !== 'number')))
      return NextResponse.json({ error: 'Invalid product data' }, { status: 400 });
   const store = await readStore();
   const index = store.products.findIndex((item) => item.id === id);
   if (index < 0) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
   store.products[index] = { ...store.products[index], ...body, id };
   await writeStore(store);
   refreshHome();
   return NextResponse.json(store.products[index]);
}
export async function DELETE(_request: Request, { params }: Context) {
   const { id } = await params;
   const store = await readStore();
   const index = store.products.findIndex((item) => item.id === id);
   if (index < 0) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
   const [deleted] = store.products.splice(index, 1);
   await writeStore(store);
   refreshHome();
   return NextResponse.json(deleted);
}
