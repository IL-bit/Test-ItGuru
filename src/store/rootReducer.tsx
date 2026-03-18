import { combineReducers } from "@reduxjs/toolkit";
import authSlice from "../features/auth/model/authSlice";
import productsSlice from "../features/products/model/productsSlice";
import addProductSlice from "../features/addProduct/model/addProductSlice";

export const rootReducer = combineReducers({
  auth: authSlice,
  products: productsSlice,
  addProduct: addProductSlice
});