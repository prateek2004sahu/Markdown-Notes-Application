# 📝 Markdown Notes App

A full-stack Notes Application with Markdown support, live preview, and complete CRUD functionality.

---

## 🚀 Features

* 📝 Create, edit, delete notes
* 🔤 Markdown editor with live preview
* ⚡ Split-screen (Editor + Preview)
* 💾 Persistent storage using SQL database
* 🔄 RESTful API (Node.js + Express)

---

## 🏗️ Tech Stack

| Layer    | Technology            |
| -------- | --------------------- |
| Frontend | React.js              |
| Backend  | Node.js + Express     |
| Database | MySQL                 |
| Others   | Axios, React-Markdown |

---

## 📁 Project Structure

notes-app/
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── server.js
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── database/
└── schema.sql

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

git clone https://github.com/your-username/notes-app.git
cd notes-app

---

### 2️⃣ Backend Setup

cd backend
npm install

Create a `.env` or edit DB config in `models/db.js`:

DB configuration:

* host: 127.0.0.1
* user: root
* password: YOUR_PASSWORD
* database: notes_app

Start backend:

npm run dev
(or)
npx nodemon server.js

---

### 3️⃣ Database Setup

Run the schema file:

mysql -u root -p < database/schema.sql

---

### 4️⃣ Frontend Setup

cd frontend
npm install
npm start

App runs on:
http://localhost:3000

Backend runs on:
http://localhost:5000

---

## 📡 API Endpoints

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| GET    | /api/notes     | Get all notes |
| POST   | /api/notes     | Create a note |
| PUT    | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

---

## ✨ Markdown Support

Supports:

* Headings (#, ##, ###)
* Bold (**text**)
* Italic (*text*)
* Lists (ordered & unordered)
* Inline code and code blocks
* Links

---

## 📸 Screenshots

(Add screenshots here)

---

## 🚀 Future Improvements

* 🔐 User Authentication (JWT)
* 🔍 Search functionality
* 🏷️ Tags / Categories
* 🌙 Dark mode
* 📜 Version history

---

## 📦 Deployment

Frontend: Vercel
Backend: Render / Railway
Database: Railway / PlanetScale

---

## 👨‍💻 Author

Prateek Sahu

---

## 📄 License

This project is for assessment purposes.
