import { createSlice } from '@reduxjs/toolkit';
import { postProductThunk } from './postProductsThunk';

interface Product {
  id: number;
  title: string;
  price: number;
  brand: string;
  sku: string;
  category: string;
  rating: number;
}

interface AddProductState {
  data: Product | null;
  loading: boolean;
  error: string | null;
  success: boolean;
  isOpen: boolean
}

const initialState: AddProductState = {
  data: null,
  loading: false,
  error: null,
  success: false,
  isOpen: false
};

const addProductSlice = createSlice({
  name: 'addProduct',
  initialState,
  reducers: {
    resetAddProductState(state) {
      state.data = null;
      state.loading = false;
      state.error = null;
      state.success = false;
    },
    handleModal(state) {
      state.isOpen = !state.isOpen;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(postProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(postProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.success = true;
      })
      .addCase(postProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Error';
        state.success = false;
      });
  },
});

export const { resetAddProductState, handleModal } = addProductSlice.actions;
export default addProductSlice.reducer;