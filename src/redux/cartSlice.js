// src/redux/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Action to add an item to the cart [cite: 28]
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    // Action to remove an item from the cart [cite: 29]
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload.id);
    },
    // Action to modify quantity 
    updateQuantity: (state, action) => {
        const item = state.items.find(item => item.id === action.payload.id);
        if (item) {
            item.quantity = action.payload.quantity;
        }
    }
  },
});

export const { addToCart, removeFromCart, updateQuantity } = cartSlice.actions;

// Selector to get cart items from the state [cite: 26]
export const selectCartItems = (state) => state.cart.items;

export default cartSlice.reducer;