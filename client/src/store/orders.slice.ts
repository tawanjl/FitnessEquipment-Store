import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api";

export interface OrderItemInput {
  productId: number;
  name: string;
  price: number;
  qty: number;
}
export interface Order {
  id: number;
  customerName: string;
  address: string;
  total: number;
  status: "PAID" | "SHIPPING" | "DELIVERED";
  items: OrderItemInput[];
}

export const fetchOrders = createAsyncThunk("orders/fetch", async () =>
  api<Order[]>("/orders")
);
export const createOrder = createAsyncThunk(
  "orders/create",
  async (payload: {
    customerName: string;
    address: string;
    items: OrderItemInput[];
  }) => api<Order>("/orders", { method: "POST", body: JSON.stringify(payload) })
);
export const shipOrder = createAsyncThunk("orders/ship", async (id: number) =>
  api<Order>(`/orders/${id}/ship`, { method: "PUT" })
);
export const deliverOrder = createAsyncThunk(
  "orders/deliver",
  async (id: number) => api<Order>(`/orders/${id}/deliver`, { method: "PUT" })
);

interface State {
  list: Order[];
  loading: boolean;
}
const initial: State = { list: [], loading: false };

const slice = createSlice({
  name: "orders",
  initialState: initial,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchOrders.pending, (s) => {
      s.loading = true;
    })
      .addCase(fetchOrders.fulfilled, (s, a) => {
        s.loading = false;
        s.list = a.payload;
      })
      .addCase(createOrder.fulfilled, (s, a) => {
        s.list.push(a.payload);
      })
      .addCase(shipOrder.fulfilled, (s, a) => {
        const i = s.list.findIndex((x) => x.id === a.payload.id);
        if (i >= 0) s.list[i] = a.payload;
      })
      .addCase(deliverOrder.fulfilled, (s, a) => {
        const i = s.list.findIndex((x) => x.id === a.payload.id);
        if (i >= 0) s.list[i] = a.payload;
      });
  },
});
export default slice.reducer;
