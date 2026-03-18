import React, { useState, useEffect } from 'react';
import styles from './styles.module.css'

import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { postProductThunk } from '../model/postProductsThunk';
import { addProduct } from '../../products/model/productsSlice';
import { resetAddProductState, handleModal } from '../model/addProductSlice';

const Form: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, success } = useAppSelector((state) => state.addProduct);

  const [title, setTitle] = useState('test');
  const [price, setPrice] = useState<number | ''>(0);
  const [brand, setBrand] = useState('test');
  const [sku, setSku] = useState('test');
  const [category, setCategory] = useState('test');

  useEffect(() => {
    if (success && data) {
      dispatch(addProduct(data));
      dispatch(resetAddProductState());
      setTitle('');
      setPrice('');
      setBrand('');
      setSku('');
      setCategory('');
    }
  }, [success]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(postProductThunk({title, price: Number(price), brand, sku, category, rating: 0}));
  };

  return (
    <div className={styles.div}>
      <div className={styles.div2}>
        <h1 className={styles.h1}>Добавить новый товар</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formDiv}>
            <label htmlFor="title">Наименование</label>
            <div>
              <input
                type="text"
                id="title"
                value={title}
                placeholder="Название товара"
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
          </div>
          <div className={styles.formDiv}>
            <label htmlFor="price">Цена</label>
            <div>
              <input
                type="number"
                id="price"
                value={price}
                placeholder="0"
                onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                required
              />
            </div>
          </div>
          <div className={styles.formDiv}>
            <label htmlFor="brand">Вендор</label>
            <div>
              <input
                type="text"
                id="brand"
                value={brand}
                placeholder="Производитель"
                onChange={(e) => setBrand(e.target.value)}
                required
              />
            </div>
          </div>
          <div className={styles.formDiv}>
            <label htmlFor="sku">Артикул</label>
            <div>
              <input
                type="text"
                id="sku"
                value={sku}
                placeholder="Артикул"
                onChange={(e) => setSku(e.target.value)}
                required
              />
            </div>
          </div>
          <div className={styles.formDiv}>
            <label htmlFor="category">Категория</label>
            <div>
              <input
                type="text"
                id="category"
                value={category}
                placeholder="Категория"
                onChange={(e) => setCategory(e.target.value)}
                required
              />
            </div>
          </div>

          <button className={styles.submit} type="submit">Добавить</button>
          <button className={styles.submit} onClick={() => dispatch(handleModal())}>Закрыть</button>
        </form>
        
      </div>
    </div>
  );
};


export default Form;