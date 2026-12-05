# Kautilya Shukla | Portfolio

A single-page personal portfolio built with plain HTML and CSS and vanilla JavaScript (Week 2).

## Sections
- **Introduction**: hero, about, education, skills, hobbies
- **Projects & Certifications**: ClimateGuard, MuscleVerse, Sewa Sankalp Bharat, plus 8 certificates
- **Contact & Developer**: contact details and developer profile

## Week 2 features
- Mobile-first responsive layout (checked at 375px, no horizontal scroll)
- Hamburger menu that toggles an `open` class on the nav (closes after tapping a link)
- Project cards generated from a `projects` array in `script.js` via `renderProjects()`
- Filter buttons (All, HTML/CSS, JavaScript, React, Node.js, Firebase) with an active state

## Week 3 features
- "My GitHub Repos" section fetched live from the GitHub REST API (`fetch` + `async/await`), with loading, error and empty states
- Repos sorted by stars, then last update; missing descriptions show "No description yet"
- Language dropdown built from the repos' unique languages
- Dark mode toggle (class on `body` that overrides CSS variables), saved in `localStorage` and applied on load; defaults to the visitor's system theme

To add a project, add one object to the `projects` array in `script.js`.

## Run locally
Open `index.html` in any browser.

## Tech
JavaScript (DOM, events, array filter/map), HTML5 (semantic elements), CSS3 (variables, Flexbox, Grid, :target lightbox, dark-mode support)
