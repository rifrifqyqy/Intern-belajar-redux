import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../faeatures/products/productsSlice";
export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});
