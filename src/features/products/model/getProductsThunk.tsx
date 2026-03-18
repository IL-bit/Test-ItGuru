import { createAsyncThunk } from '@reduxjs/toolkit';

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  brand: string;
  sku: string;
}

interface GetProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

interface Props {
  limit: number;
  skip: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  search?: string;
}

export const getProductsThunk = createAsyncThunk<
  GetProductsResponse,
  Props,
  { rejectValue: string }>('products/getProducts',  async (props, { rejectWithValue }) => {
    try {
      let url = `https://dummyjson.com/products?limit=${props.limit}&skip=${props.skip}&select=title,price,rating,brand,category,sku`;

      if (props.sortBy) {
        url += `&sortBy=${props.sortBy}&order=${props.order}`;
      }

      if (props.search) {
        url = `https://dummyjson.com/products/search?q=${props.search}&limit=${props.limit}&skip=${props.skip}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch products');
      }

      const data: GetProductsResponse = await response.json();

      return data;

    } catch (error: unknown) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Unknown error');
    }
  }
);