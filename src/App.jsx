import { useState, useMemo } from "react";
import "./App.css";

function App() {
  const studentsData = [
    { id: 1, name: "Ali Khan", className: "10th", marks: 85 },
    { id: 2, name: "Sara Ahmed", className: "9th", marks: 92 },
    { id: 3, name: "Usman Tariq", className: "10th", marks: 78 },
    { id: 4, name: "Ayesha Noor", className: "8th", marks: 88 },
    { id: 5, name: "Hamza Malik", className: "9th", marks: 95 },
    { id: 6, name: "Fatima Zahra", className: "10th", marks: 81 },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const filteredStudents = useMemo(() => {
    return studentsData.filter((student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="container">
      <div className="card">
        <h1>Student Search System</h1>

        <input
          type="text"
          placeholder="Search student by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Marks</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.className}</td>
                  <td>{student.marks}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="no-data">
                  No student found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <p className="count">
          Showing {filteredStudents.length} student(s)
        </p>
      </div>
    </div>
  );
}

export default App;