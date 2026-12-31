# Degree2Dev — SMIU BS Software Engineering & Full-Stack Mastery PWA

A modern, **mobile-first, 100% offline-capable Progressive Web App (PWA)** built for **Ebad Ali** (BS Software Engineering, 8th Semester — Sindh Madressatul Islam University, Karachi) to bridge **all 42 SMIU curriculum courses + 16 official SE electives** directly with **production industry skills & CV technologies** using natural Roman Urdu + English explanations, vivid stories, real-life engineering situations, code anatomy breakdowns, and interview simulation.

---

## Core Modules & Features

1. **Big Picture Roadmap & 14-Day "8th Semester Rescue Plan":**
   - End-to-end *"Order Biryani"* 1-Tap walkthrough showing how all 8 semesters collaborate in a single live request.
   - **Degree-to-CV Bridge:** Maps React, Next.js, TypeScript, PHP, WordPress/WooCommerce, REST APIs, AI Tools, and Agile/Git directly back to SMIU coursework.
   - Official SMIU 130 Credit Hours breakdown (`2-0`, `2-1`, `3-0`, `3-1`, `0-3` FYP).
2. **SMIU BS-SE Complete Curriculum Explorer (All 8 Semesters — 42 Courses):**
   - Covers every course code and title from `SEN101` through `SEN408` (`https://www.smiu.edu.pk/software-engineering/bs-software-engineering`), including University Electives and SE Supporting slots.
   - Every course includes: **Deep Internals (Why Invented, Under The Hood RAM/CPU/Engine Mechanics, Visual Execution Traces, Core Concept Pillars, Myths vs. Truth)**, **Kya & Kyun (Reality Check)**, **Kahani (Story)**, **Real-Life Situations**, **Detailed Code/Architecture Examples**, **Interview Weak vs. Strong Answers**, and **Interactive Quiz**.
3. **All 16 Official SMIU SE Electives Lab:**
   - Deep breakdowns of Design Patterns, SQA & Testing, SE Economics, SPM, Formal Methods, Software Architecture, SQE, SRE, SD Methodologies, Security Testing & Code Assessment, SOA, Verification Techniques, Data Warehouse, Visual Programming, Data Mining, and Game Developments.
4. **CV Skills & Core Languages Mastery (14 Skills):**
   - HTML5, CSS3 & Tailwind CSS, JavaScript (ES6+/Event Loop), TypeScript, React.js, Next.js, PHP 8+, WordPress & WooCommerce, REST APIs, Python (FastAPI/AI/Automation), Java (OOP/JVM/Spring Boot), Node.js (Event Loop/Express), AI-Assisted Engineering (Claude, Cursor, Antigravity, Kiro, ChatGPT), and Git/GitHub/Vercel/Jira/Slack/Loom/Agile.
   - Every skill teaches: **When, Why & Which Projects**, **Production Folder Structure**, **Coding Elements Breakdown**, **Developer Story**, **Real-Life Situations**, **Copyable Code Examples**, and **Mastery Quiz**.
5. **Situations Simulator, SRS Interview Flashcards & CV Projects Defense:**
   - 9 interactive production crisis simulations (CORS, Double Checkout, O(n²) lag, N+1 SQL, WordPress WSOD, IDOR, AI Diff Audit, Scope Creep, Node Event Loop Block).
   - 23 Interview Flashcards with 3D Flip + custom **Spaced Repetition System (SRS)** (`[0, 1, 3, 7, 14, 30]` days).
   - 90-second STAR pitches & likely follow-ups for Ebad's CV projects.
6. **Revision Vault, Global Offline Search & 8 Cheat Sheets:**
   - Instant full-text offline search, saved bookmarks, and printable cheat sheets (Big-O, HTTP, SOLID, SQL, React, WordPress, Git, SDLC).

---

## Tech Stack

- **Frontend:** React 18 + Vite 6 + Tailwind CSS v4
- **Icons:** Lucide React
- **Persistence:** Zero-login `localStorage` (`degree2dev_progress_v1`) + custom SRS scheduler
- **Offline PWA:** `manifest.json`, SVG + PNG icons (`192x192`, `512x512`), and custom Vite build-time Service Worker precache plugin (`public/sw.js`)

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Build production bundle (injects all assets into dist/sw.js for offline use)
npm run build

# 4. Preview production build locally
npm run preview
```

> **Windows PowerShell note:** Use `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build` if script execution policy restricts `npm`.

---

## Mobile Offline Install Guide (PWA)

### Android (Chrome / Edge)
1. Open the deployed HTTPS URL in **Google Chrome**.
2. Tap the **three-dot menu (⋮)** → **Install app** or **Add to Home screen**.
3. Confirm — opens full-screen offline anytime!

### iPhone / iPad (Safari)
1. Open the deployed HTTPS URL in **Safari**.
2. Tap **Share** → **Add to Home Screen** → **Add**.

---

## Deploy & Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Degree2Dev SMIU BS-SE & Full-Stack Mastery PWA"
git branch -M main
git remote add origin https://github.com/ebadali007/degree2dev-se-pwa.git
git push -u origin main
```

- **Vercel / Netlify:** Connect the GitHub repo → Framework: `Vite` → Build command: `npm run build` → Output directory: `dist`.
- **GitHub Pages:** `vite.config.js` already uses `base: './'` for seamless subpath hosting (`https://ebadali007.github.io/degree2dev-se-pwa/`).

---

## Portfolio Project Snippet

> **Degree2Dev — BS Software Engineering & Full-Stack Mastery PWA (React, Vite, Tailwind CSS, Service Worker, SRS)**  
> Engineered an offline-first Progressive Web App mapping a complete 4-year, 42-course (130-credit) BS Software Engineering curriculum and 16 technical electives directly to modern full-stack production engineering (React, Next.js, TypeScript, PHP, WordPress/WooCommerce, REST APIs, AI workflows, and Git/Agile). Features interactive crisis simulations, Spaced Repetition System (SRS) interview flashcards, production code-structure explorers, global offline search, and build-time Service Worker asset precaching with zero-login `localStorage` persistence.
