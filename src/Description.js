import React from 'react';
import product from './product';

const Description = () => {
  return (
    <div>
      <div className="component-label">Description</div>
      <p className="product-description">{product.description}</p>
    </div>
  );
};

export default Description;