import React, { useState } from 'react';

function Counter() {
  
  const [count, setCount] = useState(0);

  
  const handleIncrement = () => {
    setCount(count + 1);
  };

  
  const handleDecrement = () => {
    
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h2>My Counter App</h2>
      <h1 style={{ fontSize: '50px', color: '#2c3e50' }}>{count}</h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
        <button 
          onClick={handleDecrement}
          style={{ padding: '10px 20px', fontSize: '20px', cursor: 'pointer', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          - Decrement
        </button>

        <button 
          onClick={handleIncrement}
          style={{ padding: '10px 20px', fontSize: '20px', cursor: 'pointer', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Increment
        </button>
      </div>

      <button 
        onClick={() => setCount(0)}
        style={{ marginTop: '20px', background: 'none', border: '1px solid #999', cursor: 'pointer' }}
      >
        Reset to 0
      </button>
    </div>
  );
}

export default Counter;