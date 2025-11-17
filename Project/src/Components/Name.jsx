import React from 'react';
import { product } from '../Product';

const Name = () => {
  return (
    <div className="card-title">
      <span className="product-name">{product.name}</span>
    </div>
  );
};

export default Name;