import React from 'react';

function ProductList() {
  
  const products = [
    { id: 101, name: "Wireless Mouse", price: "1500 PKR", category: "Accessories" },
    { id: 102, name: "Mechanical Keyboard", price: "4500 PKR", category: "Accessories" },
    { id: 103, name: "Gaming Headset", price: "3200 PKR", category: "Audio" },
    { id: 104, name: "LED Monitor", price: "18000 PKR", category: "Display" },
    { id: 105, name: "USB Flash Drive 64GB", price: "1200 PKR", category: "Storage" }
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>
        Our Products
      </h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
        {products.map((product) => (
          <div 
            key={product.id} 
            style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '15px', 
              width: '200px',
              backgroundColor: '#f9f9f9',
              boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
            }}
          >
            <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{product.name}</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Category: {product.category}</p>
            <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>Price: {product.price}</p>
            <button style={{ 
              backgroundColor: '#3498db', 
              color: 'white', 
              border: 'none', 
              padding: '8px 12px', 
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;