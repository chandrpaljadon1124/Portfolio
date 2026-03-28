# Chandrapal Singh — Portfolio

A modern, animated personal portfolio built with **React + Node.js + MongoDB**.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (local or MongoDB Atlas)

---

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

The backend runs on **http://localhost:5000**

---

### 2. Frontend Setup

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on **http://localhost:5173**

---

## 📁 Project Structure

```
chandrapal-portfolio/
├── backend/
│   ├── models/
│   │   └── Message.js        # MongoDB message schema
│   ├── routes/
│   │   ├── contact.js        # POST /api/contact
│   │   └── messages.js       # GET /api/messages
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   ├── About.jsx
    │   │   ├── Skills.jsx
    │   │   ├── Projects.jsx
    │   │   ├── Training.jsx
    │   │   ├── Certificates.jsx
    │   │   ├── Contact.jsx
    │   │   ├── Footer.jsx
    │   │   ├── CustomCursor.jsx
    │   │   └── ParticleBackground.jsx
    │   ├── hooks/
    │   │   └── useInView.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

---

## ✨ Features

- **Custom animated cursor** with trailing ring effect
- **Particle background** with connected constellation effect
- **Typewriter animation** for roles in the hero section
- **Scroll-triggered reveals** for all sections
- **Animated skill bars** that fill on scroll into view
- **Dark glassmorphism UI** with neon cyan accent
- **Working contact form** — saves messages to MongoDB
- **Fully responsive** for mobile, tablet, desktop
- **Grid background** with radial glow effects

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Tailwind CSS, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Fonts | Clash Display, Satoshi, JetBrains Mono |
| Animations | Pure CSS + React state |

---

## 📬 Contact Form

Messages submitted via the contact form are saved to MongoDB.
To view them, hit `GET http://localhost:5000/api/messages`.

