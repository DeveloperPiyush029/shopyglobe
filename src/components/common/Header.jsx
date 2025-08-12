// src/components/common/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartItems } from '../../redux/cartSlice';
import '../../style/App.css';

const Header = () => {
  const cartItems = useSelector(selectCartItems);
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <header className="header">
      <Link to="/" className="logo">ShoppyGlobe</Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">
          Cart <span className="cart-count">{cartItemCount}</span>
        </Link>
      </nav>
    </header>
  );
};

export default Header;