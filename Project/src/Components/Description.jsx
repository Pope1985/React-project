import React from 'react';
import { product } from '../Product';

const Description = () => {
  return (
    <p className="description-text">
      {product.description}
    </p>
  );
};

export default Description;