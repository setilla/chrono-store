import { configureStore, type UnknownAction } from '@reduxjs/toolkit';
import cartReducer from '@/lib/cart/cartSlice';

export const makeStore = () =>
   configureStore({
      reducer: (state: { cart: ReturnType<typeof cartReducer> } | undefined, action: UnknownAction) => ({
         cart: cartReducer(state?.cart, action),
      }),
      devTools: false,
      middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
      enhancers: (getDefaultEnhancers) => getDefaultEnhancers({ autoBatch: false }),
   });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

