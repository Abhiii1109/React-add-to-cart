import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { logoutUser, getLoggedInUser } from '../services/authService';
import { getCart } from '../services/cartService';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getLoggedInUser();
  const cartItems = getCart();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="nav-content">
        <div className="nav-left">
          <h3>Shopping App</h3>
          <span className="welcome">Welcome, {user.username}!</span>
        </div>
        <div className="nav-right">
          <button 
            onClick={() => navigate('/products')}
            className={location.pathname === '/products' ? 'active' : ''}
          >
            Products
          </button>
          <button 
            onClick={() => navigate('/cart')}
            className={`cart-nav-btn ${location.pathname === '/cart' ? 'active' : ''}`}
          >
            Cart ({cartItems.length})
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
