// src/config/database.js
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// path to your database file
const dbPath = path.join(__dirname, "../../database/social.db");

// create database connection
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Database connection error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

module.exports = db;  // <---- export the database instance