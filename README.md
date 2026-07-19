# Sports Quiz AI - Frontend Dashboard

A modern, high-contrast monochrome **React + Vite** dashboard for generating, playing, and reviewing AI sports quizzes.

---

## 📁 Frontend Directory Structure

```
frontend/
├── index.html           # HTML template with Google Fonts (Inter, Plus Jakarta Sans)
├── package.json         # NPM package dependencies (React 19, Vite, Lucide React)
├── vite.config.js       # Vite configuration with local /api dev proxy
└── src/
    ├── main.jsx         # Application entry point
    ├── App.jsx          # Main state controller & API router
    ├── index.css        # High-contrast monochrome CSS design system
    └── components/
        ├── Header.jsx       # Branding header bar
        ├── QuizSetup.jsx    # Sport (preset + custom) & difficulty selection form
        ├── QuizActive.jsx   # Interactive multiple-choice trivia card player
        └── AgentConsole.jsx # Real-time developer log terminal
```

---

## 🛠️ Tech Stack & Design System

- **Framework**: React 19 + Vite 8
- **Icons**: Lucide React (`lucide-react`) vector icons
- **Styling**: Vanilla CSS with strict monochrome design token system (`#09090b` background, `#121215` cards, `#27272a` borders, `#ffffff` text & highlights)
- **State Management**: React `useState` & `useEffect`

---

## ⚡ Local Running Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```
   - App runs on **`http://localhost:5173/`**
   - Automatically proxies `/api` requests to `http://127.0.0.1:8000`

3. Build production bundle:
   ```bash
   npm run build
   ```

---

## 🔑 Environment Configuration

Create a `.env` file inside `frontend/` if connecting to an external backend:

```env
VITE_BACKEND_URL=https://your-backend-api.vercel.app
```

*(If `VITE_BACKEND_URL` is omitted, the frontend uses relative `/api` paths suitable for single-project monorepos on Vercel)*.

---

## 🚀 Vercel Deployment

1. Import `frontend` folder on Vercel.
2. Build Command: `npm run build`
3. Output Directory: `dist`
4. Set Environment Variable `VITE_BACKEND_URL` if deploying backend separately.
