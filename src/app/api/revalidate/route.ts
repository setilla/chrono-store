import { NextResponse } from 'next/server';
import { isRevalidateAuthorized, refreshHome } from '@/lib/data/revalidate';
export async function POST(request: Request) {
   if (!isRevalidateAuthorized(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
   refreshHome();
   return NextResponse.json({ revalidated: true, tag: 'home' });
}

