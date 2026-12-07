import { NextResponse } from 'next/server';
import { refreshHome } from '@/lib/data/revalidate';
import { readStore, writeStore, type HomeData } from '@/lib/data/store';
export async function GET() {
   return NextResponse.json((await readStore()).home);
}
export async function PUT(request: Request) {
   const body = (await request.json().catch(() => null)) as Partial<HomeData> | null;
   if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid home content' }, { status: 400 });
   const store = await readStore();
   store.home = { ...store.home, ...body };
   await writeStore(store);
   refreshHome();
   return NextResponse.json(store.home);
}

