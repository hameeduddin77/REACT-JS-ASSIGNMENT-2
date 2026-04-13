import React from 'react';

function StudentList() {
  
  const students = [
    { id: 1, name: "Ali", age: 20, class: "Web Development" },
    { id: 2, name: "Ahmed", age: 22, class: "Graphic Design" },
    { id: 3, name: "Hameed", age: 25, class: "Frontend Dev" },
    { id: 4, name: "Sara", age: 21, class: "Mobile App" }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Student List</h2>
      <ul>
        
        {students.map((student) => (
          <li key={student.id} style={{ marginBottom: '10px', listStyle: 'none', borderBottom: '1px solid #ccc' }}>
            <strong>Name:</strong> {student.name} | 
            <strong> Age:</strong> {student.age} | 
            <strong> Class:</strong> {student.class}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;