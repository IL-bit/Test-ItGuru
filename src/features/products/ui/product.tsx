import React from 'react';
import styles from './styles.module.css';
import plus2 from '../../../assets/plus2.svg';
import dots from '../../../assets/dots.svg';

interface ProductProps {
  data: {
    title: string;
    category: string;
    vendor: string;
    price: number;
    rating: number;
    sku: string;
  }
}

const Product: React.FC<ProductProps> = ({ data }) => {
  return (
    <div className={`row ${styles.card}`}>
      <div className={`col-3 px-4 d-flex ${styles.col3} align-items-center`}>
        <input type="checkbox" />
        <div className={styles.image}></div>
        <div className={styles.category}>
          <h6>{data.title}</h6>
          <p>{data.category}</p>
        </div>
      </div>
      <div className={`col-7 px-4 d-flex ${styles.col7} justify-content-between align-items-center`}>
        <p>{data.vendor}</p>
        <p>{data.sku}</p>
        <p>{data.rating}</p>
        <p>{data.price}</p>
      </div>
      <div className={`col-2 px-4 ${styles.col2} d-flex justify-content-center align-items-center`}>
        <button><img src={plus2} alt="Plus" /></button>
        <button><img src={dots} alt="Dots" /></button>
      </div>
    </div>
  )
}

export default Product;