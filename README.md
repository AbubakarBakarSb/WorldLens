<<<<<<< HEAD
# WorldLens — my notes

Hi — this is WorldLens, a small learning project where I built a country explorer app with React and Vite. I wrote this README in plain language so you (and future me) can quickly understand how to run the app and what I changed.

What this app does (in simple words)

- It shows a list of countries with flags.
- You can search and filter countries (region, language, sub-region, etc.).
- Click a country to see details like capital, population, languages, and bordering countries.
- It supports dark mode.

Why I built it

- To learn React + routing + state management.
- To practice making the app more professional: better error handling, accessibility fixes (alt text), and not bundling the huge data file directly.

Quick start — how I run it on my computer

1. Install dependencies (one time):

```bash
npm install
```

2. Start the dev server while I work on code:

```bash
npm run dev
```

3. Build for production (when I want to test the final bundle):

```bash
npm run build
npm run preview
```

How to push this project to GitHub (what I do)

1. If this folder isn't a git repo yet:

```bash
git init
git add .
git commit -m "WorldLens project"
git remote add origin <YOUR-GITHUB-URL>
git branch -M main
git push -u origin main
```

2. If it is already a git repo, I usually:

```bash
git add .
git commit -m "save progress"
git push
```

Notes about the code — things I already fixed or recommend

- I moved the big country JSON out of the main bundle flow (I load it dynamically) so the app loads faster.
- I fixed dark-mode handling so it doesn't mutate the DOM during render.
- I added alt text for images and better error handling for invalid country routes.

What I want to do next (recommendations)

- Move `data.json` to `public/` and fetch it at runtime for simpler caching.
- Add PropTypes or convert to TypeScript for safer code.
- Add a couple of tests (Vitest + React Testing Library) and a GitHub Action to run lint/tests on each push.
- Improve accessibility: add labels to selects and aria attributes.

Troubleshooting tips (what I check when something breaks)

- If the country page is blank: open the browser console, check for errors and look at Network tab to confirm the JSON loaded.
- If styles don't show up: check the component imports the correct CSS file and class names match.

If you want me to do anything next, say one of these (I will implement it):

- "move data to public" — I'll move `data.json` to `public/` and update fetch logic.
- "add prop types" — I'll add PropTypes to main components.
- "add tests" — I'll add a couple of quick tests and a GitHub Actions workflow.
- "overwrite README" — I'll replace this file or create a nicer one in my own words.

Thanks — tell me which of the next steps you'd like and I'll start working on it.
=======
# WorldLens
Hi — this is WorldLens, a small learning project where I built a country explorer app with React and Vite. 
>>>>>>> 4e41c0d7da7a6d598803505e1a58fe3a978bc6a2
