import { configureStore } from '@reduxjs/toolkit';
import products from './products.slice';
import cart from './cart.slice';
import orders from './orders.slice';
import auth from './auth.slice';

export const store = configureStore({ reducer: { products, cart, orders ,auth } });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
