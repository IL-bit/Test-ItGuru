import { createAsyncThunk } from '@reduxjs/toolkit';

interface CreateProductProps {
  title: string;
  price: number;
  brand: string;
  sku: string;
  category: string;
  rating: number;
}

interface Product {
  id: number;
  title: string;
  price: number;
  brand: string;
  sku: string;
  category: string;
  rating: number;
}

export const postProductThunk = createAsyncThunk<
  Product,
  CreateProductProps,
  { rejectValue: string }>('createProduct/createProduct', async (props, { rejectWithValue }) => {
    try {
      const response = await fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(props),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create product');
      }

      const data: Product = await response.json();

      return data;

    } catch (error: unknown) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Unknown error');
    }
  }
);