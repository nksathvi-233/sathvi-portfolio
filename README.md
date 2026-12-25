# Sathvi N K — Personal Portfolio

A modern, responsive developer portfolio built with **React + Vite** for **Sathvi N K**, a B.E. Information Science and Engineering student at **NMAMIT, Nitte**.

## Features

- **Midnight Navy & Champagne Gold Design**: Clean, luxurious, accessible UI featuring Playfair Display headings, Inter body typography, thin gold accents, semantic HTML5, smooth scrolling, and subtle scroll-reveal animations (`prefers-reduced-motion` supported).
- **Complete Profile Sections**: Hero with framed studio portrait and `SNK` monogram, About Me, Education vertical timeline, Technical Skills grouped by category, Certifications with structured preview frames, Languages & Interests, Contact cards with copy and direct mail/GitHub/LinkedIn links, and Back-to-Top button.
- **Interactive Resume & Certificate Uploads**: Attach Sathvi's resume PDF and certificate images (`PNG`, `JPG`, `WebP`) directly in the browser (persisted locally in IndexedDB) or place static assets in `public/` for public deployment.
- **Easy Content Maintenance**: All profile copy, skills, education entries, certifications, and privacy toggles are centralized in `src/data/portfolioData.js`.

## Project Structure

```text
sathvi/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── public/
│   ├── favicon.svg
│   ├── resume/                    # Place Sathvi_NK_Resume.pdf here
│   └── certificates/              # Place certificate images here
├── src/
│   ├── components/                # Modular section & modal components
│   ├── data/portfolioData.js      # Centralized factual content & privacy flags
│   ├── hooks/useScrollReveal.js   # Lightweight IntersectionObserver hook
│   ├── styles/                    # tokens.css and global.css
│   ├── utils/assetStorage.js      # IndexedDB persistence for uploads
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build and preview the production bundle:
   ```bash
   npm run build
   npm run preview
   ```

## Adding Your Resume PDF & Certificate Images Permanently

While the UI supports uploading files directly in the browser for previewing and testing, public visitors on GitHub Pages or Vercel will see static assets placed in `public/`:

1. **Resume PDF**:
   - Copy your PDF to `public/resume/Sathvi_NK_Resume.pdf`.
   - In `src/data/portfolioData.js`, update:
     ```js
     resume: {
       staticPdfPath: './resume/Sathvi_NK_Resume.pdf',
       downloadFilename: 'Sathvi_NK_Resume.pdf',
     }
     ```
2. **Certificate Images**:
   - Copy images into `public/certificates/` (e.g., `copilot-level-3.png`).
   - In `src/data/portfolioData.js`, set `staticImagePath: './certificates/copilot-level-3.png'` on the matching certification item.
3. **Contact Privacy Control**:
   - Before publishing publicly, review `contact.privacy.showPhone` and `contact.privacy.showLocation` in `src/data/portfolioData.js` to confirm owner approval.

## Deploying

### Option A: Vercel (Recommended)

1. Push this repository to GitHub (or install the Vercel CLI: `npm i -g vercel`).
2. Import the repository at [vercel.com/new](https://vercel.com/new) — Vercel automatically detects Vite (`npm run build`, output directory `dist`), or run:
   ```bash
   npx vercel --prod
   ```

### Option B: GitHub Pages

This project includes `.github/workflows/deploy.yml` and `base: './'` in `vite.config.js` so paths work seamlessly on both user sites and project subpaths.

1. Initialize Git and push to a GitHub repository on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/nksathvi-233/<your-repo-name>.git
   git push -u origin main
   ```
2. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` will automatically build and deploy the portfolio to `https://nksathvi-233.github.io/<your-repo-name>/`.
