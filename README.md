# VNIT Academic Hub

A modern, full-stack academic companion built exclusively for **VNIT (Visvesvaraya National Institute of Technology), Nagpur** students across all academic years (1st–4th Year B.Tech & 5th Year B.Arch) and all 10 departments.

## Features

- **Structured VNIT Curriculum:** Organized by Academic Year, Department (CSE, AI & DS, ECE, EEE, Mechanical, Civil, Chemical, MME, Mining, Architecture), Semester, Subject (with official VNIT course codes, credits, and L-T-P structure), and Topic.
- **Topic Learning Workspace:**
  - **Embedded Video Player:** 1–2 curated lectures per topic with an Option 1 / Option 2 switcher (platform, duration, instructor), Theater/Focus mode (`Maximize`), and fallback links.
  - **Lecture Notes:** Markdown + KaTeX engineering math + syntax-highlighted code blocks with copy buttons and PDF export.
  - **Practice Problem Sheet:** 15–25 problems per topic tagged by difficulty (`Easy`, `Medium`, `Exam-Level`), collapsible Hints and Step-by-Step Solutions, solved checkboxes, and PDF export.
  - **Quick Formulas & Timestamped Notes:** Collapsible formula cheat sheet and localStorage-persisted timestamped personal notes.
- **Global Command Search (`Ctrl/Cmd + K`):** Fuzzy search powered by Fuse.js across departments, course codes, subjects, and topics.
- **Student Progress & Exam Prep:** LocalStorage-backed progress tracking, Sessional 1 / Sessional 2 / End-Sem filtering, Curriculum Scheme selector (`2024`, `2021`, `2018`), and Dark/Light theme toggle.

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Serve production build
node scripts/populate-data.mjs --audit       # Validate curriculum embed URLs
node scripts/populate-data.mjs --fetch-vnit  # Fetch official PDF links from vnit.ac.in
```
