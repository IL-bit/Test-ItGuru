import React from 'react';
import styles from './styles.module.css';
import arrow from '../../../assets/arrow.svg';

import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { changePage, nextClick, prevClick } from '../model/productsSlice';

const Slider: React.FC = () => {
  const dispatch = useAppDispatch();

  const { page, limit, total } = useAppSelector((state) => state.products);

  const totalPages = Math.ceil(total / limit);

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="row">
      <div className="col-12 p-4 d-flex justify-content-between align-items-center">
        <p className={styles.shown}>Показано <span>{start}-{end}</span> из <span>{total}</span></p>

        <div className={styles.slider}>
          <button onClick={() => dispatch(prevClick())} disabled={page === 1}>
            <img src={arrow} alt="Previous" />
          </button>

          <div>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => dispatch(changePage(p))}
                className={p === page ? styles.active : ''}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={() => dispatch(nextClick())}
            disabled={page === totalPages}
          >
            <img src={arrow} alt="Next" />
          </button>

        </div>
      </div>
    </div>
  );
};

export default Slider;