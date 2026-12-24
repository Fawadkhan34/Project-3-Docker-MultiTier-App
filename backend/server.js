const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.disable("x-powered-by");
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost,http://localhost:30080").split(",");
app.use(cors({ origin: allowedOrigins, methods: ["GET", "POST", "PUT", "DELETE"] }));
app.use(express.json());

// MySQL connection pool
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("MySQL connection error:", err.message);
  } else {
    console.log("Connected to MySQL successfully");
    connection.release();
  }
});

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.get("/health", (req, res) => {
  res.send("Backend Healthy ✅");
});

// Get Employees
app.get("/employees", (req, res) => {
  db.query("SELECT * FROM employees", (err, result) => {
    if (err) {
      console.error("Get employees error:", err.message);
      return res.status(500).json({ error: "Unable to retrieve employees" });
    }
    res.json(result);
  });
});

// Add Employee
app.post("/employees", (req, res) => {
  const { name, email, department, role, status } = req.body;

  const sql =
    "INSERT INTO employees (name, email, department, role, status) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, email, department, role, status], (err, result) => {
    if (err) {
      console.error("Add employee error:", err.message);
      return res.status(500).json({ error: "Unable to add employee" });
    }
    res.json({ message: "Employee Added", id: result.insertId });
  });
});

// Update Employee
app.put("/employees/:id", (req, res) => {
  const { name, email, department, role, status } = req.body;

  const sql =
    "UPDATE employees SET name=?, email=?, department=?, role=?, status=? WHERE id=?";

  db.query(
    sql,
    [name, email, department, role, status, req.params.id],
    (err, result) => {
      if (err) {
        console.error("Update employee error:", err.message);
        return res.status(500).json({ error: "Unable to update employee" });
      }
      res.json({ message: "Employee Updated" });
    }
  );
});

// Delete Employee
app.delete("/employees/:id", (req, res) => {
  db.query(
    "DELETE FROM employees WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        console.error("Delete employee error:", err.message);
        return res.status(500).json({ error: "Unable to delete employee" });
      }
      res.json({ message: "Employee Deleted" });
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
