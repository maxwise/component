import React from 'react';
import product from './product';

const Price = () => {
  return (
    <div>
      <div className="component-label">Price</div>
      <p className="product-price">${product.price}</p>
    </div>
  );
};

export default Price;