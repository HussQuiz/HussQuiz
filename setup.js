const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("quiz_platform.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("Connected to SQLite database ✅");
  }
});

db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    coins INTEGER DEFAULT 0
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS quizzes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT,
    correct_answer TEXT,
    reward INTEGER
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS tournaments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entry_coins INTEGER,
    prize TEXT
  )
`);

db.close(() => {
  console.log("Database setup complete 🎉");
});
