import { configureStore } from "@reduxjs/toolkit";
import { productReducer } from "../redux/features/products/productSlice";
import { useSelector, type TypedUseSelectorHook } from "react-redux";
import { brandReducer } from "../redux/features/brands/brandSlice";
import { cartReducer } from "../redux/features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    productReducer,
    brandReducer,
    cartReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
