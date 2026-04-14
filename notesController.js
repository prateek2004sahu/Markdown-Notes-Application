const db = require("../models/db");

exports.getAllNotes = (req, res) => {
  db.query("SELECT * FROM notes", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.createNote = (req, res) => {
  const { title, content } = req.body;

  db.query(
    "INSERT INTO notes (title, content) VALUES (?, ?)",
    [title, content],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId });
    }
  );
};

exports.updateNote = (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  db.query(
    "UPDATE notes SET title=?, content=? WHERE id=?",
    [title, content, id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Updated" });
    }
  );
};

exports.deleteNote = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM notes WHERE id=?", [id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Deleted" });
  });
};