// src/components/Cart/Cart.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { selectCartItems } from '../../redux/cartSlice';
import CartItem from './CartItem.jsx';
import '../../style/App.css';

const Cart = () => {
  const cartItems = useSelector(selectCartItems);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {/* Render the list of cart items [cite: 36] */}
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} /> // Unique key prop [cite: 37]
          ))}
          <div className="cart-total">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;