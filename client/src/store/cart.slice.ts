import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "./products.slice";

interface CartItem {
  product: Product;
  qty: number;
}
interface State {
  items: CartItem[];
}
const initial: State = { items: [] };

const slice = createSlice({
  name: "cart",
  initialState: initial,
  reducers: {
    addToCart: (s, a: PayloadAction<Product>) => {
      const f = s.items.find((i) => i.product.id === a.payload.id);
      if (f) f.qty += 1;
      else s.items.push({ product: a.payload, qty: 1 });
    },
    removeFromCart: (s, a: PayloadAction<number>) => {
      s.items = s.items.filter((i) => i.product.id !== a.payload);
    },
    changeQty: (s, a: PayloadAction<{ id: number; qty: number }>) => {
      const it = s.items.find((i) => i.product.id === a.payload.id);
      if (it) it.qty = a.payload.qty;
    },
    clearCart: (s) => {
      s.items = [];
    },
  },
});

export const { addToCart, removeFromCart, changeQty, clearCart } =
  slice.actions;
export default slice.reducer;
