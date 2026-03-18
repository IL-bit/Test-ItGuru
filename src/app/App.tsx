
import React from 'react';
import { Routes, Route } from "react-router-dom";
import { useAppSelector } from '../store/hooks';
import PrivateRoute from '../components/PrivateRoute';

import LoginPage from './login/LoginPage';
import ProductsPage from './products/ProductsPage';

const App: React.FC = () => {
  const isAuth = useAppSelector(state => state.auth.isAuth);
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/products" element={<PrivateRoute element={<ProductsPage />} isAuthenticated={isAuth} />} />
    </Routes>
  )
};

export default App;