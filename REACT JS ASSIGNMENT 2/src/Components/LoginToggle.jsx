import React, { useState } from 'react';

function LoginToggle() {
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'Arial' }}>
      
      
      {isLoggedIn ? (
        
        <div>
          <h1 style={{ color: '#2ecc71' }}>Welcome User! 👋</h1>
          <p>Aap kamyabi se login ho chuke hain.</p>
          <button 
            onClick={() => setIsLoggedIn(false)}
            style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            Logout
          </button>
        </div>
      ) : (
        
        <div>
          <h1>Login Form</h1>
          <div style={{ marginBottom: '10px' }}>
            <input type="text" placeholder="Username" style={{ padding: '8px', marginBottom: '5px' }} /><br />
            <input type="password" placeholder="Password" style={{ padding: '8px' }} />
          </div>
          <button 
            onClick={() => setIsLoggedIn(true)}
            style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            Login
          </button>
        </div>
      )}

    </div>
  );
}

export default LoginToggle;