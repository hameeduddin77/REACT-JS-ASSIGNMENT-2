import React from 'react';

function EmployeeList() {
  
  const employees = [
    { id: 1, name: "Hameed", position: "Manager" },
    { id: 2, name: "Ali", position: "Developer" },
    { id: 3, name: "Ahmed", position: "Designer" }
  ];

  
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Employee Records</h2>

      
      {employees.length > 0 ? (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {employees.map((emp) => (
            <li key={emp.id} style={{ 
              padding: '10px', 
              borderBottom: '1px solid #ddd',
              backgroundColor: '#f4f4f4',
              marginBottom: '5px'
            }}>
              <strong>{emp.name}</strong> - {emp.position}
            </li>
          ))}
        </ul>
      ) : (
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#ff7675', 
          color: 'white', 
          textAlign: 'center',
          borderRadius: '5px' 
        }}>
          <h3>No Employees Found</h3>
        </div>
      )}
    </div>
  );
}

export default EmployeeList;