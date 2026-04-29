const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

function connectWithRetry() {
  db.connect((err) => {
    if (err) {
      console.log("Retrying DB connection...");
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log("Connected to MySQL");
    }
  });
}

connectWithRetry();

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.get("/health", (req, res) => {
  res.send("Backend Healthy ✅");
});

app.get("/employees", (req, res) => {
  db.query("SELECT * FROM employees", (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result);
    }
  });
});

// Add Employee
app.post("/employees", (req, res) => {
  const { name, email, department, role, status } = req.body;
  const sql =
    "INSERT INTO employees (name, email, department, role, status) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, email, department, role, status], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Employee Added");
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
      if (err) return res.status(500).send(err);
      res.send("Employee Updated");
    }
  );
});

// Delete Employee
app.delete("/employees/:id", (req, res) => {
  db.query("DELETE FROM employees WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Employee Deleted");
  });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
