import React, { useEffect } from 'react';
import Product from './product';
import Slider from './slider';
import styles from './styles.module.css';

import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { getProductsThunk } from '../model/getProductsThunk';
import { changeSort } from '../model/productsSlice';

const Products: React.FC = () => {
  const dispatch = useAppDispatch();

  const { data, page, limit, sortBy, order, search, loading, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(getProductsThunk({limit, skip: (page - 1) * limit, sortBy, order, search}));
  }, [page, sortBy, order, search]);

  return (
    <>
      <div className="row">
        <div className={`col-3 px-4 ${styles.col1}`}>
          <h6 
            onClick={() => dispatch(changeSort('title'))} 
            className={sortBy === 'title' ? styles.active : ''}>Наименование</h6>
        </div>

        <div className={`col-7 px-4 d-flex justify-content-between ${styles.col}`}>
          <h6 
            onClick={() => dispatch(changeSort('brand'))} 
            className={sortBy === 'brand' ? styles.active : ''}>Вендор</h6>
          <h6 
            onClick={() => dispatch(changeSort('sku'))} 
            className={sortBy === 'sku' ? styles.active : ''}>Артикул</h6>
          <h6 
            onClick={() => dispatch(changeSort('rating'))} 
            className={sortBy === 'rating' ? styles.active : ''}>Оценка</h6>
          <h6 
            onClick={() => dispatch(changeSort('price'))} 
            className={sortBy === 'price' ? styles.active : ''}>Цена, ₽</h6>
        </div>

        <div className={`col-2 px-4 ${styles.col}`} />
      </div>

      {loading && <div>Loading...</div>}

      {error && <div>{error}</div>}
      
      {data.map((item) => (
        <Product
          key={item.id}
          data={{
            title: item.title,
            category: item.category,
            vendor: item.brand, 
            price: item.price,
            rating: item.rating,
            sku: item.sku
          }}
        />
      ))}

      <Slider />
    </>
  );
};

export default Products;