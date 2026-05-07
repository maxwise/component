import React from 'react';
import product from './product';

const Name = () => {
  return (
    <div>
      <div className="component-label">Product Name</div>
      <h2 className="product-name">{product.name}</h2>
    </div>
  );
};

export default Name;