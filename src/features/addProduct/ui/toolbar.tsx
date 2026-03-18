import React, { useEffect, useState } from 'react';
import styles from './styles.module.css';
import plus from '../../../assets/plus.svg';
import arrows from '../../../assets/arrows.svg';

import { useAppSelector, useAppDispatch } from '../../../store/hooks';
import { getProductsThunk } from '../../products/model/getProductsThunk';
import { handleModal } from '../model/addProductSlice';
import Form from './form';


const Toolbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { page, limit, sortBy, order, search } = useAppSelector((state) => state.products);
  const isOpen = useAppSelector(state => state.addProduct.isOpen);

  const handleReload = () => {
    dispatch(getProductsThunk({limit, skip: (page - 1) * limit, sortBy, order, search}));
  };
  return (
    <div className="col-12 pt-4 px-4 d-flex justify-content-between align-items-center">
      <h4 className={styles.h4t}>Все позиции</h4>

      <div className={styles.buttons}>
        <button onClick={() => handleReload()}>
          <img src={arrows} alt="Arrows" />
        </button>

        <button onClick={() => dispatch(handleModal())}>
          <img src={plus} alt="Plus" />
          Добавить
        </button>
      </div>
      {isOpen && (
        <Form />
      )}
    </div>
  );
};

export default Toolbar;