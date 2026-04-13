mport React, { useState } from 'react';

function ChangeText() {
  
  const [text, setText] = useState("Purana Text: Hello!");

  
  const handleButtonClick = () => {
    setText("Naya Text: React Click Event Kaam Kar Raha Hai!");
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{text}</h1>
      
      
      <button 
        onClick={handleButtonClick}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Click Me to Change Text
      </button>
    </div>
  );
}

export default ChangeText;