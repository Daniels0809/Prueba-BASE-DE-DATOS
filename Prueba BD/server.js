import mysql from "mysql2"; // o require("mysql2") npm i express, fs, csv-parser, node
import fs from 'fs';
import csv from "csv-parser";
import express from "express";
import cors from "cors";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Qwe.123*",
  database: "transactions"
});

connection.connect((error) => {
  if (error) {
    console.error("Connection error:", error);
    return;
  }
  console.log("Successful connection to MySQL");
});

const app = express();

app.use(cors());

fs.createReadStream('data/clients.csv')
  .pipe(csv())
  .on('data', (row) => {
    console.log(row);
    console.log('-------------------');


    connection.query("INSERT INTO clients(id_client,client_name,address,phone,email,platform_used) VALUES (?,?,?,?,?,?)", [row.id_client, row.client_name, row.address, row.phone, row.email, row.platform_used], (error, result) => {
      if (error) throw error;


      console.log(result);
    })
  })


fs.createReadStream('data/transaction_status.csv')
  .pipe(csv())
  .on('data', (row) => {
    console.log(row);
    console.log('-------------------');


    connection.query("INSERT INTO transaction_status(id_status,transaction_status) VALUES (?,?)", [row.id_status, row.transaction_status], (error, result) => {
      if (error) throw error;


      console.log(result);
    })
  })

fs.createReadStream('data/transactions.csv')
  .pipe(csv())
  .on('data', (row) => {
    console.log(row);
    console.log('-------------------');


    connection.query("INSERT INTO transactions(id_transaction,transaction_date,transaction_amount,id_status,transaction_type) VALUES (?,?,?,?,?)", [row.id_transaction, row.transaction_date, row.transaction_amount, row.id_status, row.transaction_type], (error, result) => {
      if (error) throw error;


      console.log(result);
    })
  })

fs.createReadStream('data/invoices.csv')
  .pipe(csv())
  .on('data', (row) => {
    console.log(row);
    console.log('-------------------');

    connection.query("INSERT INTO invoices(invoice_id,id_transaction,id_client,billing_period,billed_amount,amount_paid ) VALUES (?,?,?,?,?,?)", [row.invoice_id, row.id_transaction, row.id_client, row.billing_period, row.billed_amount, row.amount_paid], (error, result) => {
      if (error) throw error;


      console.log(result);
    })
  })


// ================== BOOT THE SERVER ==================
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

app.get("/invoices", (req, res) => {
const sql = "SELECT * FROM invoices";
connection.query(sql, (error, results) => {
if (error) {
  res.status(500).json({ error: "Error getting invoice" });
  return;
}
res.json(results); // We return all invoices in JSON format
});
});

//  Get UNA invoice by its id_invoice
app.get("/invoices/:id", (req, res) => {
const { id } = req.params; // Tomamos el id desde la URL
const sql = "SELECT * FROM invoices WHERE invoice_id = ?";
connection.query(sql, [id], (error, results) => {
if (error) {
  res.status(500).json({ error: "Error al obtener la invoice" });
  return;
}
if (results.length === 0) {
  res.status(404).json({ message: "invoice no encontrada" });
  return;
}
res.json(results[0]); // We return only the found invoice
});
});

// Create a NEW invoice
app.post("/invoice", express.json(), (req, res) => {
const { id_transaction, id_client, billing_period, billed_amount, amount_paid} = req.body;

const sql = "INSERT INTO invoice(id_transaction, id_client, billing_period, billed_amount, amount_paid) VALUES (?, ?, ?, ?, ?)";
connection.query(sql, [id_transaction, id_client, billing_period, billed_amount, amount_paid], (error, result) => {
if (error) {
  res.status(500).json({ error: "Error creating the invoice" });
  return;
}
res.json({ message: "invoice created successfully", invoice_id: result.insertId });
});
});

// Update an EXISTING invoice
app.put("/invoices/:id", express.json(), (req, res) => {
const { id } = req.params; // ID of the invoice to update
const { id_transaction, id_client, billing_period, billed_amount, amount_paid } = req.body;

const sql = "UPDATE invoices SET id_transaction=?, id_client=?, billing_period=?, billed_amount=?, amount_paid=? WHERE invoice_id=?";
connection.query(sql, [id_transaction, id_client, billing_period, billed_amount, amount_paid, id], (error, result) => {
if (error) {
  res.status(500).json({ error: "Error updating invoice" });
  return;
}
if (result.affectedRows === 0) {
  res.status(404).json({ message: "invoice not found" });
  return;
}
res.json({ message: "invoice updated successfully" });
});
});

//  Delete an invoice
app.delete("/invoice/:id", (req, res) => {
const { id } = req.params;

const sql = "DELETE FROM invoice WHERE invoice_id=?";
connection.query(sql, [id], (error, result) => {
if (error) {
  res.status(500).json({ error: "Error deleting the invoice" });
  return;
}
if (result.affectedRows === 0) {
  res.status(404).json({ message: "invoice not found" });
  return;
}
res.json({ message: "invoice successfully removed" });
});
});