import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../services/cartService';

const products = [
  { id: 1, name: 'iPhone 15', price: 75000 },
  { id: 2, name: 'Samsung Galaxy S24', price: 89000 },
  { id: 3, name: 'MacBook Pro', price: 120000 },
  { id: 4, name: 'iPad Air', price: 90000 },
  { id: 5, name: 'AirPods Pro', price: 45000 },
  { id: 6, name: 'Apple Watch', price: 55000 }
];

const ProductList = () => {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    addToCart(product);
    setMessage(`${product.name} added to cart!`);
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div className="product-list">
      <div className="header-actions">
        <h2>Products</h2>
        <button onClick={() => navigate('/cart')} className="cart-button">
          Go to Cart
        </button>
      </div>
      
      {message && <p className="success">{message}</p>}
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="price">{product.price.toFixed(2)}</p>
            <button 
              onClick={() => handleAddToCart(product)}
              className="add-to-cart-btn"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
