import React, { useState, useEffect } from 'react';
import './App.css';
//functions
function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
         const response = await fetch('https://dummyjson.com/products?limit=100');
        const data = await response.json();
        
         const transformedProducts = data.products.map((product, index) => ({
          id: product.id,
          productName: product.title,
          currentInventory: Math.floor(Math.random() * 500), 
          averageSales: Math.floor(Math.random() * 100) + 1, 
          daysToReplenish: Math.floor(Math.random() * 21) + 7, 
          
          brand: product.brand,
          category: product.category,
          price: product.price,
          rating: product.rating,
          thumbnail: product.thumbnail
        }));
        
        setProducts(transformedProducts);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch products from API');
        setLoading(false);
        console.error('Error fetching products:', err);
      }
    };

    fetchProducts();
  }, []);

  const needsReorder = (product) => {
    const weeksOfCover = product.currentInventory / product.averageSales;
    const leadTimeWeeks = product.daysToReplenish / 7;
    return weeksOfCover <= leadTimeWeeks + 1;
  };

  const reorderProducts = products.filter(needsReorder);

  if (loading) {
    return (
      <div className="app">
        <header className="header">
          <h1>Inventory Reorder Dashboard</h1>
        </header>
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <header className="header">
          <h1>Inventory Reorder Dashboard</h1>
        </header>
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Inventory Reorder Dashboard</h1>
        <div className="stats">
          <span>Total Products: {products.length}</span>
          <span>Need Reorder: {reorderProducts.length}</span>
        </div>
      </header>

      <div className="main">
        <div className="table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Current Inventory</th>
                <th>Avg Sales/Week</th>
                <th>Days to Replenish</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reorderProducts.map(product => (
                <tr key={product.id}>
                  <td className="product-name">
                    <div className="product-info">
                      {product.thumbnail && (
                        <img 
                          src={product.thumbnail} 
                          alt={product.productName}
                          className="product-thumbnail"
                        />
                      )}
                      <span>{product.productName}</span>
                    </div>
                  </td>
                  <td>{product.brand}</td>
                  <td>{product.category}</td>
                  <td>{product.currentInventory}</td>
                  <td>{product.averageSales}</td>
                  <td>{product.daysToReplenish}</td>
                  <td>
                    <span className="status-badge">Reorder</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {reorderProducts.length === 0 && (
            <div className="no-data">
              No products need reordering at this time.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;