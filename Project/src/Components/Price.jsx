import React from 'react';
import { product } from '../Product';

const Price = () => {
  return (
    <div className="price-container">
      <span className="price-badge">
        ${product.price.toFixed(2)}
      </span>
    </div>
  );
};

export default Price;