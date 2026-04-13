import React from 'react';
import './Fruits.css'; 

function Fruits() {
  const fruitList = [
    { id: 1, name: "Mango", color: "Yellow", price: "200/kg" },
    { id: 2, name: "Apple", color: "Red", price: "250/kg" },
    { id: 3, name: "Banana", color: "Yellow", price: "120/doz" },
    { id: 4, name: "Grapes", color: "Green", price: "300/kg" },
    { id: 5, name: "Orange", color: "Orange", price: "150/doz" }
  ];

  return (
    <div className="fruits-container">
      {fruitList.map((fruit) => (
        <div key={fruit.id} className="fruit-card">
          <h3>{fruit.name}</h3>
          <p style={{ color: fruit.color.toLowerCase(), fontSize: '14px' }}>
            Color: {fruit.color}
          </p>
          <p>{fruit.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Fruits;