'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { makeStore, type AppStore } from '@/lib/cart/store';
import { hydrateCart, type CartItem } from '@/lib/cart/cartSlice';

interface Props {
   children: ReactNode;
}

const ClientCartProvider = ({ children }: Props) => {
   const storeRef = useRef<AppStore | null>(null);
   if (!storeRef.current) storeRef.current = makeStore();
   const store = storeRef.current;
   useEffect(() => {
      try {
         const saved = localStorage.getItem('chrono-cart');
         store.dispatch(hydrateCart(saved ? (JSON.parse(saved) as CartItem[]) : []));
      } catch {
         store.dispatch(hydrateCart([]));
      }
      return store.subscribe(() => {
         if (store.getState().cart.hydrated) {
            localStorage.setItem('chrono-cart', JSON.stringify(store.getState().cart.items));
         }
      });
   }, [store]);
   return <Provider store={store}>{children}</Provider>;
};

export default ClientCartProvider;
