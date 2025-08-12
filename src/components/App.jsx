// src/components/App.jsx
import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../redux/store';
import Header from './common/Header.jsx';
import '../style/App.css';

// Implement code splitting and lazy loading [cite: 39]
const ProductList = lazy(() => import('./products/ProductList.jsx'));
const ProductDetail = lazy(() => import('./products/ProductDetail.jsx'));
const Cart = lazy(() => import('./Cart/Cart.jsx'));
const NotFound = lazy(() => import('./common/NotFound.jsx'));

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Header />
        <main className="container">
          {/* Use Suspense as a fallback for lazy-loaded components [cite: 39] */}
          <Suspense fallback={<div>Loading page...</div>}>
            <Routes>
              {/* Implement routing using React Router [cite: 32] */}
              <Route path="/" element={<ProductList />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
      </Router>
    </Provider>
  );
}

export default App;