import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { getNotes, createNote } from "./api/notesApi";

function App() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    const res = await getNotes();
    setNotes(res.data);
  };

  const handleSave = async () => {
    await createNote({ title, content });
    loadNotes();
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* LEFT - EDITOR */}
      <div style={{ width: "50%", padding: "10px" }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        
        <textarea
          style={{ width: "100%", height: "80%" }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={handleSave}>Save</button>
      </div>

      {/* RIGHT - PREVIEW */}
      <div style={{ width: "50%", padding: "10px", background: "#f4f4f4" }}>
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}

export default App;