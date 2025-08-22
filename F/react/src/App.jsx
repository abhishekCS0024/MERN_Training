import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data); // ✅ use response.data directly
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map((product) => (
        <div key={product.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <img src={product.image} alt="XXX" />
          <p><b>Price:</b> ${product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default App;
