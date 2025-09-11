import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import ProductList from './components/Productlist'
import Cart from './components/Cart';
import Navbar from './components/Navbar';
import { getLoggedInUser } from './services/authService';

const ProtectedRoute = ({ children }) => {
  const user = getLoggedInUser();
  if (!user) {
    return <Navigate to="/login" />;
  }
  return (
    <>
      <Navbar />
      {children}
    </>
  );
};

const App = () => {
  const user = getLoggedInUser();
  
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/products"
            element={
              <ProtectedRoute>
                <ProductList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to={user ? "/products" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
