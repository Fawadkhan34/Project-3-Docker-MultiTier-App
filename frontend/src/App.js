
import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const API = process.env.REACT_APP_API_URL;

  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    status: "Active",
  });

  const loadEmployees = () => {
    fetch(`${API}/employees`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load employees");
        return res.json();
      })
      .then((data) => setEmployees(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addEmployee = (e) => {
    e.preventDefault();

    fetch(`${API}/employees`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(await res.text());
        }
        loadEmployees();
        setFormData({
          name: "",
          email: "",
          department: "",
          role: "",
          status: "Active",
        });
        setShowForm(false);
        alert("Employee added successfully!");
      })
      .catch((err) => {
        console.error(err);
        alert("Could not add employee. Please try again.");
      });
  };

  const deleteEmployee = (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    fetch(`${API}/employees/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Delete failed");
        loadEmployees();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🐳 Docker Multi-Tier App</h2>
        <ul>
          <li>🏠 Dashboard</li>
          <li>👥 Employees</li>
          <li onClick={() => setShowForm(true)}>➕ Add Employee</li>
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
            <button onClick={() => setShowForm(!showForm)}>
              {showForm ? "Cancel" : "Add Employee"}
            </button>
          </div>

          {showForm && (
            <form onSubmit={addEmployee} className="employee-form">
              <h3>Add New Employee</h3>

              <input
                name="name"
                placeholder="Employee Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
                required
              />

              <input
                name="role"
                placeholder="Position"
                value={formData.role}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <button type="submit">Save Employee</button>
            </form>
          )}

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

import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const API = process.env.REACT_APP_API_URL;

  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    status: "Active",
  });

  const loadEmployees = () => {
    fetch(`${API}/employees`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load employees");
        return res.json();
      })
      .then((data) => setEmployees(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addEmployee = (e) => {
    e.preventDefault();

    fetch(`${API}/employees`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(await res.text());
        }
        loadEmployees();
        setFormData({
          name: "",
          email: "",
          department: "",
          role: "",
          status: "Active",
        });
        setShowForm(false);
        alert("Employee added successfully!");
      })
      .catch((err) => {
        console.error(err);
        alert("Could not add employee. Please try again.");
      });
  };

  const deleteEmployee = (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    fetch(`${API}/employees/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Delete failed");
        loadEmployees();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🐳 Docker Multi-Tier App</h2>
        <ul>
          <li>🏠 Dashboard</li>
          <li>👥 Employees</li>
          <li onClick={() => setShowForm(true)}>➕ Add Employee</li>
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
            <button onClick={() => setShowForm(!showForm)}>
              {showForm ? "Cancel" : "Add Employee"}
            </button>
          </div>

          {showForm && (
            <form onSubmit={addEmployee} className="employee-form">
              <h3>Add New Employee</h3>

              <input
                name="name"
                placeholder="Employee Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
                required
              />

              <input
                name="role"
                placeholder="Position"
                value={formData.role}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <button type="submit">Save Employee</button>
            </form>
          )}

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

