console.log("script.js loaded");

/* ===== Project data: add a new object here and a new card appears ===== */
const projects = [
  {
    title: "ClimateGuard",
    subtitle: "Climate Awareness Web App",
    thumb: "thumb-climate",
    description: "A full-stack platform that recommends plants suited to your local climate using live weather data. A secure Node/Express backend proxies the OpenWeatherMap API, and the React interface presents plant suggestions with care information and AI-assisted insights.",
    tags: ["React", "Node.js", "Express", "Tailwind", "OpenWeatherMap"],
    link: "https://github.com/kautilyaFSD15/Climate_Guard",
    linkText: "View on GitHub"
  },
  {
    title: "MuscleVerse",
    subtitle: "Fitness & Bodybuilding Website",
    thumb: "thumb-muscle",
    description: "A responsive fitness hub bringing workout routines, diet guidance, a calorie calculator, supplement information and a Hall of Fame together in one place, built for desktop, tablet and mobile.",
    tags: ["HTML/CSS", "JavaScript", "Bootstrap"],
    link: "https://muscleverse.vercel.app",
    linkText: "Live Demo"
  },
  {
    title: "Sewa Sankalp Bharat",
    subtitle: "Social Welfare Platform · Team Project",
    thumb: "thumb-seva",
    description: "A platform connecting NGOs, donors, volunteers and beneficiaries across India. It supports NGO registration and verification, monetary and physical donations, volunteer sign-up, Razorpay payments and Gemini AI-based NGO matching.",
    tags: ["React", "Node.js", "Express", "Firebase", "Firestore", "Gemini AI", "Razorpay"],
    link: "https://sewasankalpbharat.vercel.app",
    linkText: "Live Demo"
  }
];

const grid = document.querySelector("#project-grid");
const filterBar = document.querySelector("#filters");

function renderProjects(filter = "All") {
  const list = filter === "All" ? projects : projects.filter(p => p.tags.includes(filter));
  grid.innerHTML = ""; // clear before each render

  if (list.length === 0) {
    grid.innerHTML = `<p class="no-projects">No projects with this tag yet.</p>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="thumb ${p.thumb}" aria-hidden="true">${p.title}</div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p class="tag">${p.subtitle}</p>
        <p>${p.description}</p>
        <ul class="chips small">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
        <a class="card-link" href="${p.link}" target="_blank" rel="noopener noreferrer">${p.linkText} &rarr;</a>
      </div>
    </article>`).join("");
}

filterBar.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

renderProjects();

/* ===== Mobile hamburger menu ===== */
const nav = document.querySelector("#main-nav");
const toggle = document.querySelector("#nav-toggle");

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.innerHTML = open ? "&times;" : "&#9776;";
}

toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
// Stretch goal: close the menu after tapping a link
nav.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => setMenu(false)));

/* ===== Week 3: dark mode toggle (saved in localStorage) ===== */
const themeBtn = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  const dark = theme === "dark";
  document.body.classList.toggle("dark", dark);
  themeBtn.innerHTML = dark ? "&#9728;&#65039;" : "&#127769;";
  themeBtn.setAttribute("aria-pressed", String(dark));
  themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

function getSavedTheme() {
  try { return localStorage.getItem("theme"); } catch (e) { return null; }
}

// Saved choice wins; otherwise follow the visitor's system setting
applyTheme(getSavedTheme() || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked: theme just won't persist */ }
});

/* ===== Week 3: live GitHub repos ===== */
const GITHUB_USER = "kautilyaFSD15";
const REPO_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`;

const repoGrid = document.querySelector("#repo-grid");
const repoStatus = document.querySelector("#repo-status");
const langFilter = document.querySelector("#lang-filter");
let allRepos = [];

function renderRepos(language = "All") {
  const list = language === "All" ? allRepos : allRepos.filter(r => r.language === language);
  repoGrid.innerHTML = list.map(r => `
    <article class="repo-card">
      <h3>${r.name}</h3>
      <p>${r.description || "No description yet"}</p>
      <div class="repo-meta">
        <span>&#128196; ${r.language || "Not specified"}</span>
        <span>&#11088; ${r.stargazers_count}</span>
      </div>
      <a class="card-link" href="${r.html_url}" target="_blank" rel="noopener noreferrer">View repository &rarr;</a>
    </article>`).join("");
}

async function loadRepos() {
  repoStatus.textContent = "Loading...";
  repoStatus.classList.remove("error");
  try {
    const response = await fetch(REPO_URL);
    if (!response.ok) {
      throw new Error(response.status === 403
        ? "GitHub's request limit was reached. Please try again in a while."
        : `GitHub responded with status ${response.status}.`);
    }
    const data = await response.json();
    // best work first: most stars, then most recently updated
    allRepos = data.sort((a, b) =>
      b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at));

    if (allRepos.length === 0) {
      repoStatus.textContent = "No public repositories to show yet.";
      return;
    }
    // stretch goal: language dropdown from the unique languages
    const languages = [...new Set(allRepos.map(r => r.language).filter(Boolean))].sort();
    langFilter.innerHTML = `<option value="All">All languages</option>` +
      languages.map(l => `<option value="${l}">${l}</option>`).join("");
    langFilter.disabled = false;

    repoStatus.textContent = ""; // remove 'Loading...'
    renderRepos();
  } catch (error) {
    console.error("Could not load repos:", error);
    repoStatus.classList.add("error");
    repoStatus.textContent = `Sorry, the repositories could not be loaded. ${error.message || ""} Please check your connection and refresh.`;
  }
}

langFilter.addEventListener("change", () => renderRepos(langFilter.value));
loadRepos();
