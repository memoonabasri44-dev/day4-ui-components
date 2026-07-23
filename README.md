# UI Component Kit — Day 4 (Week 3 Frontend Task)

A small React + Tailwind CSS component library and showcase page, built for Day 4 of the Week 3 Frontend task: **UI Libraries & Reusable Components**.

## Features

- Tailwind CSS v4 setup (via `@tailwindcss/vite`)
- Reusable components: **Button**, **Input**, **Modal**, **Card**
- Component composition demo (`Card.Header`, `Card.Body`, `Card.Footer`)
- Responsive layout (mobile, tablet, desktop)
- Dark / light theme toggle using React Context + `localStorage`

## Tech Stack

- React 19 + Vite
- Tailwind CSS 4
- Plain CSS variables for theming (no external UI kit)

## Project Structure

```
src/
  components/
    Button.jsx
    Input.jsx
    Modal.jsx
    Card.jsx
    ThemeToggle.jsx
  context/
    ThemeContext.jsx
  App.jsx
  index.css
screenshots/
  light-desktop.png
  dark-desktop.png
  modal-dark.png
  light-mobile.png
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Screenshots

**Light theme (desktop)**
![Light desktop](screenshots/light-desktop.png)

**Dark theme (desktop)**
![Dark desktop](screenshots/dark-desktop.png)

**Modal component (dark theme)**
![Modal dark](screenshots/modal-dark.png)

**Mobile view (responsive)**
![Light mobile](screenshots/light-mobile.png)

## Push to GitHub

```bash
git init
git add .
git commit -m "Day 4: UI components + Tailwind + theme toggle"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

> Create the empty repo first on GitHub (github.com → New repository), then run the commands above from inside this project folder.

## Deploy to Vercel

**Option A — Vercel website (easiest)**
1. Go to vercel.com and sign in with your GitHub account.
2. Click **Add New → Project**.
3. Select this GitHub repo.
4. Framework preset: **Vite** (auto-detected). Leave build command as `npm run build` and output directory as `dist`.
5. Click **Deploy**. Vercel gives you a live URL like `https://your-repo-name.vercel.app`.
6. Every future `git push` to `main` auto-redeploys.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel        # first deploy, follow prompts
vercel --prod # deploy to production URL
```

## Live Demo & Repo

- Live URL (Vercel): _add your link after deploying_
- GitHub Repo: _add your repo link here_
