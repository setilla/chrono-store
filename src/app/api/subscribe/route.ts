import { NextResponse } from 'next/server';
import { readStore, writeStore } from '@/lib/data/store';
export async function POST(request: Request) {
   const body = (await request.json().catch(() => null)) as { email?: string } | null;
   const email = body?.email?.trim().toLowerCase();
   if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 });
   const store = await readStore();
   if (store.subscribers.includes(email)) return NextResponse.json({ message: 'You are already subscribed' });
   store.subscribers.push(email);
   await writeStore(store);
   return NextResponse.json({ message: 'Thanks for subscribing' }, { status: 201 });
}

