// src/components/products/ProductList.jsx
import React, { useState } from 'react';
import useProducts from '../../hooks/useProducts';
import ProductItem from './ProductItem.jsx';
import '../../style/App.css';

const ProductList = () => {
  const { products, loading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');

  // Implement the search feature to filter products [cite: 27]
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="product-list-container">
      <h2>Our Products</h2>
      <input
        type="text"
        placeholder="Search for products..."
        className="search-bar"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {/* Render the list of products [cite: 35] */}
      <div className="product-list">
        {filteredProducts.map(product => (
          // Provide a unique key to each list item [cite: 37]
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;