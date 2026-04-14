const db = mysql.createConnection({
  host: "127.0.0.1",   // ✅ use this instead of localhost
  user: "root",
  password: "YOUR_PASSWORD",
  database: "notes_app"
});