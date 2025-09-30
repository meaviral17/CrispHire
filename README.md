Perfect 👍 let’s finish the **must-fix codes** one by one.
We need 3 things:

1. **README.md**
2. **Minimal Jest + RTL tests**
3. **ESLint + Prettier config**

---

## 📄 1. `README.md`

````markdown
# Crisphire – AI-Powered Interview Assistant

Crisphire is a React + Node.js app that simulates AI-powered interviews.  
It has two tabs:

- **Interviewee (Chat)** – Candidate uploads resume, answers timed questions, gets scored.
- **Interviewer (Dashboard)** – Recruiter can view all candidates, search/sort, export reports.

---

## ✨ Features
- Resume upload (PDF/DOCX) → extracts name, email, phone
- Missing fields prompt (chatbot asks before starting)
- Interview flow: 6 Qs (2 easy, 2 medium, 2 hard) with timers
- Auto-submit on timeout
- AI-generated questions & scoring (fallback to mock if AI unavailable)
- Final candidate score + summary
- Interviewer dashboard: sortable list, candidate transcript, PDF export
- Persistent state (resume interview after refresh)
- Welcome Back modal for unfinished sessions

---

## 🛠️ Tech Stack
- **Frontend:** React + TypeScript + Vite, Redux Toolkit, Redux Persist, Ant Design
- **Backend:** Node.js + Express
- **Persistence:** LocalStorage via redux-persist
- **AI API:** Mock fallback + pluggable to Groq/OpenAI/etc.

---

## ⚡ Quick Start (Local)

### 1. Clone repo
```bash
git clone https://github.com/yourname/crisphire.git
cd crisphire
````

### 2. Backend

```bash
cd apps/backend
npm install
cp .env.example .env   # add your GROQ_API_KEY (optional)
npm run dev
```

Backend runs at `http://localhost:4000`

### 3. Frontend

```bash
cd apps/frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## 🌍 Deployment

### Frontend (Vercel/Netlify)

* Build `apps/frontend`
* Set `VITE_API_BASE` env var to backend URL

### Backend (Render/Heroku/Railway)

* Deploy `apps/backend`
* Set `GROQ_API_KEY` or other API key in env

---

## 🔑 Env Variables

* `VITE_API_BASE` – Frontend → Backend URL
* `GROQ_API_KEY` – Backend AI key (optional, mock fallback if missing)

---

## 🔒 Privacy Note

Uploaded resumes are parsed **in-memory only** and never stored.