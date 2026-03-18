import React, { useState } from 'react';
import styles from './styles.module.css';
import searchIcon from '../../../assets/search.svg';

import { useAppDispatch } from '../../../store/hooks';
import { changeSearch, clean } from '../../products/model/productsSlice';

const Search: React.FC = () => {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState('');

  const handleSearch = (val: string) => {
    setValue(val);

    if (val.trim() === '') {
      dispatch(clean()); 
    }

    dispatch(changeSearch(val));
  };

  return (
    <div className="col-12 d-flex justify-content-center position-relative px-4">
      <h3 className={styles.h3}>Товары</h3>
      <div className={styles.search}>
        <button>
          <img src={searchIcon} alt="#" />
        </button>
        <input type="text" placeholder="Поиск товаров..." value={value} onChange={(e) => handleSearch(e.target.value)} />
      </div>
    </div>
  );
};

export default Search;