import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getProductsThunk } from './getProductsThunk';

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  brand: string;
  sku: string;
}

export interface ProductsState {
  data: Product[];
  total: number;
  page: number;
  limit: number;
  sortBy: string;
  order: 'asc' | 'desc';
  search: string;
  loading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  data: [],
  total: 0,
  page: 1,
  limit: 10,
  sortBy: '',
  order: 'asc',
  search: '',
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {

    changePage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },

    nextClick(state) {
      if (state.page * state.limit < state.total) {
        state.page += 1;
      }
    },

    prevClick(state) {
      if (state.page > 1) {
        state.page -= 1;
      }
    },

    changeSort(state, action: PayloadAction<string>) {
      if (state.sortBy === action.payload) {
        state.order = state.order === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortBy = action.payload;
        state.order = 'asc';
      }
    },

    changeSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
    },

    addProduct(state, action: PayloadAction<Product>) {
      state.data.unshift(action.payload);
      state.total += 1;
    },

    clean(state) {
      state.data = [];
      state.page = 1;
      state.total = 0;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(getProductsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(getProductsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Error';
      });
  },
});

export const {
  changePage,
  nextClick,
  prevClick,
  changeSort,
  changeSearch,
  addProduct, 
  clean
} = productsSlice.actions;

export default productsSlice.reducer;