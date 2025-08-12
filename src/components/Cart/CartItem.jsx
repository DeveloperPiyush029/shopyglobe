// src/components/Cart/CartItem.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { removeFromCart } from '../../redux/cartSlice';
import '../../style/App.css';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleRemove = () => {
    // Button to remove product from cart [cite: 29]
    dispatch(removeFromCart({ id: item.id }));
  };

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} />
      <div className="cart-item-details">
        <h4>{item.title}</h4>
        <p>${item.price} x {item.quantity}</p>
      </div>
      <button onClick={handleRemove} className="remove-btn">Remove</button>
    </div>
  );
};

export default CartItem;