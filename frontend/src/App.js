import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/employees`)
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error(err));
  }, []);

  const deleteEmployee = (id) => {
    fetch(`${process.env.REACT_APP_API_URL}/employees/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setEmployees(employees.filter((emp) => emp.id !== id));
      })
      .catch((err) => console.error(err));
  };

 const addEmployee = () => {
  const newEmployee = {
    name: "New User",
    email: "new@example.com",
    department: "DevOps",
    role: "Engineer",
    status: "Active",
  };

  fetch(`${process.env.REACT_APP_API_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newEmployee),
  })
    .then(() => window.location.reload())
    .catch((err) => console.error(err));
};




  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🐳 Docker Multi-Tier App</h2>
        <ul>
          <li>🏠 Dashboard</li>
          <li>👥 Employees</li>
          <li>➕ Add Employee</li>
          <li>ℹ About</li>
        </ul>
      </aside>

      <main className="main">
        <header className="topbar">
          <h1>Welcome to Docker Multi-Tier App 👋</h1>
          <span className="badge">🟢 Backend Healthy</span>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Total Employees</h3>
            <p>{employees.length}</p>
          </div>
          <div className="card">
            <h3>Active Employees</h3>
            <p>{employees.filter(emp => emp.status === "Active").length}</p>
          </div>
          <div className="card">
            <h3>Departments</h3>
            <p>{new Set(employees.map(emp => emp.department)).size}</p>
          </div>
          <div className="card">
            <h3>System Status</h3>
            <p>Online</p>
          </div>
        </section>

        <section className="table-section">
          <div className="table-header">
            <h2>Employee Management</h2>
            <button onClick={addEmployee}>Add Employee</button>
          </div>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Position</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>{emp.role}</td>
                  <td>{emp.status}</td>
                  <td>
                    <button onClick={() => deleteEmployee(emp.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <footer>
          Frontend (React) → Backend (Node.js) → Database (MySQL)
        </footer>
      </main>
    </div>
  );
}

export default App;
