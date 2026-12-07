import 'server-only';
import { revalidateTag } from 'next/cache';

export const HOME_TAG = 'home';
export function refreshHome() {
   revalidateTag(HOME_TAG, { expire: 0 });
}
export function isRevalidateAuthorized(request: Request) {
   const secret = process.env.REVALIDATE_SECRET;
   return Boolean(secret && request.headers.get('authorization') === `Bearer ${secret}`);
}

