import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api";

export interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
  description?: string;
  imageUrl?: string;
}

export const fetchProducts = createAsyncThunk("products/fetch", async () =>
  api<Product[]>("/products")
);
export const addProduct = createAsyncThunk(
  "products/add",
  async (p: Omit<Product, "id">) =>
    api<Product>("/products", { method: "POST", body: JSON.stringify(p) })
);
export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, data }: { id: number; data: Partial<Product> }) =>
    api<Product>(`/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
);
export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id: number) => {
    await api(`/products/${id}`, { method: "DELETE" });
    return id;
  }
);

interface State {
  items: Product[];
  loading: boolean;
  error?: string;
}
const initialState: State = { items: [], loading: false };

const slice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => {
      s.loading = true;
      s.error = undefined;
    })
      .addCase(fetchProducts.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(fetchProducts.rejected, (s, a) => {
        s.loading = false;
        s.error = String(a.error.message || "error");
      })
      .addCase(addProduct.fulfilled, (s, a) => {
        s.items.push(a.payload);
      })
      .addCase(updateProduct.fulfilled, (s, a) => {
        const i = s.items.findIndex((x) => x.id === a.payload.id);
        if (i >= 0) s.items[i] = a.payload;
      })
      .addCase(deleteProduct.fulfilled, (s, a) => {
        s.items = s.items.filter((x) => x.id !== a.payload);
      });
  },
});

export default slice.reducer;
