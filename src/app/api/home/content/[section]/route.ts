import { NextResponse } from 'next/server';
import { refreshHome } from '@/lib/data/revalidate';
import { readStore, writeStore, type HomeData } from '@/lib/data/store';
type Context = { params: Promise<{ section: string }> };
const sections = ['hero', 'latest', 'story', 'brands', 'detail', 'newsletter', 'footerColumns'] as const;
export async function GET(_request: Request, { params }: Context) {
   const { section } = await params;
   if (!sections.includes(section as (typeof sections)[number]))
      return NextResponse.json({ error: 'Unknown home section' }, { status: 404 });
   return NextResponse.json((await readStore()).home[section as keyof HomeData]);
}
export async function PUT(request: Request, { params }: Context) {
   const { section } = await params;
   if (!sections.includes(section as (typeof sections)[number]))
      return NextResponse.json({ error: 'Unknown home section' }, { status: 404 });
   const value = await request.json().catch(() => null);
   if (value === null) return NextResponse.json({ error: 'Invalid section data' }, { status: 400 });
   const store = await readStore();
   store.home = { ...store.home, [section]: value } as HomeData;
   await writeStore(store);
   refreshHome();
   return NextResponse.json(store.home[section as keyof HomeData]);
}
export async function PATCH(request: Request, context: Context) {
   return PUT(request, context);
}
export async function DELETE(_request: Request, { params }: Context) {
   const { section } = await params;
   if (!sections.includes(section as (typeof sections)[number]))
      return NextResponse.json({ error: 'Unknown home section' }, { status: 404 });
   const store = await readStore();
   const key = section as keyof HomeData;
   store.home = { ...store.home, [key]: null } as unknown as HomeData;
   await writeStore(store);
   refreshHome();
   return NextResponse.json({ deleted: true, section });
}
