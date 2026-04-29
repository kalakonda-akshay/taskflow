# TaskFlow 🗂️

A modern, responsive **Task Management Application** built with React. Features user authentication, full CRUD operations, real-time UI updates, and a clean industrial-minimal design.

---

## ✨ Features

- 🔐 **User Authentication** — Register, Login, Logout with protected routes
- ✅ **CRUD Operations** — Create, Read, Update, Delete tasks
- 🏷️ **Priority Levels** — Low, Medium, High with color coding
- 📂 **Categories** — Work, Personal, Shopping, Health, and more
- 🔍 **Filters & Search** — Filter by status, priority, category; full-text search
- 📊 **Dashboard Stats** — Live task counters and progress indicators
- ⚡ **Real-time UI Updates** — Instant state updates via React Context
- 📱 **Responsive Design** — Mobile-first, works on all screen sizes
- 💾 **Local Storage** — Data persists across sessions

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/taskflow.git
cd taskflow

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

---

## 🧪 Demo Credentials

You can register a new account, or use the pre-seeded demo:

| Email | Password |
|-------|----------|
| `demo@taskflow.com` | `demo1234` |

---

## 📁 Project Structure

```
taskflow/
├── public/
│   └── index.html
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskModal.jsx
│   │   ├── FilterBar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/           # Global state via React Context
│   │   ├── AuthContext.jsx
│   │   └── TaskContext.jsx
│   ├── hooks/             # Custom React hooks
│   │   └── useLocalStorage.js
│   ├── pages/             # Route-level page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Dashboard.jsx
│   ├── utils/             # Helpers & constants
│   │   └── helpers.js
│   ├── App.jsx
│   ├── index.js
│   └── index.css
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Library | React 18 |
| Routing | React Router v6 |
| State Management | React Context API |
| Persistence | localStorage |
| Styling | Pure CSS (CSS Variables + Flexbox/Grid) |
| IDs | uuid |

---

## 📸 Screenshots

> Dashboard showing tasks filtered by priority and status.

---

## 🔮 Future Enhancements

- [ ] WebSocket real-time sync (Socket.io backend)
- [ ] Drag-and-drop Kanban board
- [ ] Due date reminders & notifications
- [ ] Team collaboration & task assignment
- [ ] REST API backend (Node.js + Express + MongoDB)
- [ ] Dark / Light theme toggle

---

## 📄 License

MIT License — feel free to use and modify.

---

*Built with ❤️ for Thiranex Internship*
