import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './style.module.css';
import logo from '../../../assets/logo.svg';
import user from '../../../assets/user.svg';
import lock from '../../../assets/lock.svg';
import cancel from '../../../assets/cancel.svg';

import { loginThunk } from '../model/authThunk';
import { useAppSelector, useAppDispatch } from '../../../store/hooks';

const Form: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuth, accessToken, refreshToken, error } = useAppSelector(state => state.auth);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [remember, setRemember] = useState<boolean>(false);
  const [error2, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Заполните все поля');
      return;
    }

    dispatch(
      loginThunk({
        username: email,
        password,
        expiresInMins: 30,
        remember, 
      })
    );
  };
    useEffect(() => {
      if (isAuth && accessToken && refreshToken) {
        navigate('/products'); 
      }
    }, [isAuth, accessToken, refreshToken])
  return (
<div className={styles.div}>
      <div className={styles.div2}>
        <img src={logo} className={styles.img} alt="Logo" />
        <h1 className={styles.h1}>Добро пожаловать!</h1>
        <h4 className={styles.h4}>Пожалуйста, авторизуйтесь</h4>

        <form className={styles.form} onSubmit={handleSubmit}>

          <div className={styles.formDiv}>
            <label htmlFor="email">Email</label>
            <div>
              <img src={user} alt="Email" />
              <input
                type="text"
                id="email"
                placeholder="Введите email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="button" onClick={() => setEmail('')}>
                <img src={cancel} alt="Cancel" />
              </button>
            </div>
          </div>

          <div className={styles.formDiv}>
            <label htmlFor="password">Password</label>
            <div>
              <img src={lock} alt="Password" />
              <input
                type="password"
                id="password"
                placeholder="•••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.remember}>
            <input
              type="checkbox"
              id="remember"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />
            <label htmlFor="remember">Запомнить данные</label>
          </div>

          {error || error2 && <p style={{ color: 'red', marginBottom: '10px' }}>{error || error2}</p>}

          <button className={styles.submit} type="submit">
            Войти
          </button>

        </form>

        <div className={styles.divider}>
          <hr />
          <span>или</span>
          <hr />
        </div>
        <p className={styles.p}>
          Нет аккаунта? <a href="#">Создать</a>
        </p>
      </div>
    </div>
  )
}

export default Form;