import React from 'react';
import { product } from '../Product';

const Image = () => {
  return (
    <div className="image-container">
      <img 
        src={product.image} 
        alt={product.name}
        className="product-image"
      />
    </div>
  );
};

export default Image;