import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type CartItem = { id: string; name: string; brand: string; image: string; price: number; quantity: number };
type CartState = { items: CartItem[]; hydrated: boolean };
const initialState: CartState = { items: [], hydrated: false };

const cartSlice = createSlice({
   name: 'cart',
   initialState,
   reducers: {
      hydrateCart(state, action: PayloadAction<CartItem[]>) {
         state.items = action.payload;
         state.hydrated = true;
      },
      addToCart(state, action: PayloadAction<Omit<CartItem, 'quantity'>>) {
         const existing = state.items.find((item) => item.id === action.payload.id);
         if (existing) existing.quantity += 1;
         else state.items.push({ ...action.payload, quantity: 1 });
      },
      setQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
         const item = state.items.find((entry) => entry.id === action.payload.id);
         if (item) item.quantity = Math.max(0, action.payload.quantity);
         state.items = state.items.filter((entry) => entry.quantity > 0);
      },
      removeFromCart(state, action: PayloadAction<string>) {
         state.items = state.items.filter((item) => item.id !== action.payload);
      },
      clearCart(state) {
         state.items = [];
      },
   },
});

export const { hydrateCart, addToCart, setQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

