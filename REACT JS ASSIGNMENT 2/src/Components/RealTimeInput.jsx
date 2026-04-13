import React, { useState } from 'react';

function RealTimeInput() {
  
  const [inputValue, setInputValue] = useState("");

  
  const handleChange = (event) => {
    setInputValue(event.target.value); 
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h3>Real-Time Text Tracker</h3>
      
      <input 
        type="text" 
        placeholder="Yahan kuch likhen..." 
        value={inputValue} 
        onChange={handleChange} 
        style={{
          padding: '10px',
          width: '300px',
          borderRadius: '5px',
          border: '1px solid #ccc'
        }}
      />

      <div style={{ marginTop: '20px', color: '#2c3e50' }}>
        <strong>Aapne ye type kiya:</strong>
        <p style={{ 
          fontSize: '20px', 
          fontWeight: 'bold', 
          color: '#e67e22',
          wordWrap: 'break-word' 
        }}>
          {inputValue}
        </p>
      </div>
    </div>
  );
}

export default RealTimeInput;