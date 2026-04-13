import React, { useState } from 'react';

function Notification() {

  const [unreadCount, setUnreadCount] = useState(5);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Dashboard</h2>

      
      {unreadCount > 0 && (
        <div style={{
          padding: '10px',
          backgroundColor: '#ffeaa7',
          border: '1px solid #fab1a0',
          borderRadius: '5px',
          color: '#d63031',
          fontWeight: 'bold'
        }}>
          ⚠️ You have {unreadCount} unread notifications!
        </div>
      )}

      <button 
        onClick={() => setUnreadCount(0)} 
        style={{ marginTop: '10px', cursor: 'pointer' }}
      >
        Mark all as read
      </button>
    </div>
  );
}

export default Notification;