# Sai Keerthi — Portfolio (React + Vite)

Personal portfolio website built with **React 18** and **Vite**. Designed for GitHub Pages with automatic CI/CD via GitHub Actions.

---

## 🚀 Quick Start (Local Dev)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## 📦 Build for Production

```bash
npm run build
# Output goes to /dist folder
```

---

## 📁 Project Structure

```
sk-portfolio/
├── index.html                  ← Vite entry point
├── vite.config.js              ← Vite config (base: './')
├── package.json
├── .github/
│   └── workflows/
│       └── deploy.yml          ← Auto GitHub Pages deployment
└── src/
    ├── main.jsx                ← React root
    ├── App.jsx                 ← Root component
    ├── index.css               ← All global styles
    ├── data/
    │   └── resume.js           ← ⭐ All your content lives here
    ├── hooks/
    │   └── useScrollReveal.js  ← Intersection Observer hook
    └── components/
        ├── Cursor.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Experience.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

---

## ✏️ Customizing Content

**All content is in one file: `src/data/resume.js`**

- Update name, email, phone, LinkedIn → top of the file
- Add/edit jobs → `experience` array
- Add/edit skills → `skills` array
- Add/edit projects → `projects` array

No need to touch any component files for content changes.

---

## 🎨 Customizing Styles

All CSS variables (colors, fonts, spacing) are at the top of `src/index.css` in the `:root` block:

```css
:root {
  --gold:  #c9a96e;   /* accent color */
  --bg:    #0a0a0a;   /* background */
  --text:  #e8e4dc;   /* body text */
  /* ... */
}
```

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| CSS Variables | Theming |
| Intersection Observer API | Scroll animations |
| GitHub Actions | CI/CD |
| GitHub Pages | Hosting |
