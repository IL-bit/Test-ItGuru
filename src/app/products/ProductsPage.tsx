import React from 'react';
import Toolbar from '../../features/addProduct/ui/toolbar';
import Search from '../../features/addProduct/ui/search';
import Products from '../../features/products/ui/products';


const ProductsPage: React.FC = () => {
  return (
    <div className="container-fluid py-4 h-100">
      <div className="row">
        <Search />
      </div>
      <div className="row mt-4">
        <Toolbar />
      </div>
      <Products />
    </div>
  )
}
  
export default ProductsPage;