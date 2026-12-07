/* ==========================================================
   Omar Gad — portfolio motion
   GSAP + ScrollTrigger + Draggable + Lenis
   ========================================================== */

const IMG = "assets/img/";

/* ---------------- PROJECT DATA ---------------- */
const PROJECTS = [
  {
    id: "nelly",
    tab: "Project 01", date: "Oct 2026 · Graduation project",
    title: "NELLY",
    line: "A voice-first agent that reads your screen, plans the steps, and clicks and types for you — and stops to ask before anything risky.",
    role: "orchestrator, desktop app & vision integration",
    tags: ["LangGraph", "Python", "YOLO", "PaddleOCR", "Electron", "React"],
    bg: "#1b1a18", fg: "#f5f4ef", tab_bg: "#2d4fd6", tab_fg: "#fff",
    media: { type: "img", src: IMG + "nelly-art.webp", rot: "3deg" },
    media2: { src: IMG + "nelly-art2.webp" },
    meta: [["Type", "Graduation project"], ["Team", "Multi-team, ECU"], ["Stack", "LangGraph · Electron"], ["Status", "Live desktop runs"]],
    stats: [["232", "tests passing"], ["~5s", "full test run"], ["EN+AR", "OCR & voice"]],
    sections: [
      ["What it is", [
        "You say a goal out loud. NELLY reads the screen, breaks the goal into steps, and does the clicking and typing across the browser and native Windows apps.",
        "It verifies the result after every single action, and recovers when something goes wrong.",
        "Routine steps run on their own; sending, deleting, uploading or changing settings stop at an approval gate."
      ]],
      ["What I built", [
        "The LangGraph state machine that runs every task: understand → plan → perceive → choose one action → safety gate → execute → verify → recover.",
        "Integration with the vision team's live detector (YOLO) and OCR (PaddleOCR, English + Arabic) through shared contracts — nothing copied.",
        "Checkpointing to SQLite, JSONL run logs, and a dry-run executor so the whole graph is testable with no GPU, no screen and no clicks.",
        "The Electron + React desktop client: landing, onboarding wizard, agent workspace with approval gates, and a mission-control view."
      ]]
    ],
    gallery: [IMG + "nelly-art.webp", IMG + "nelly-art2.webp"],
    links: []
  },
  {
    id: "cvoom",
    tab: "Project 02", date: "Nov 2026",
    title: "Cvoom",
    line: "A personal career agent that finds jobs, writes a truthful ATS-friendly CV for each one, and never submits anything without you.",
    role: "agent design, backend & fact-checking pipeline",
    tags: ["LangGraph", "FastAPI", "Groq / Claude", "Python", "pytest"],
    bg: "#f2c230", fg: "#151515", tab_bg: "#151515", tab_fg: "#f2c230",
    media: { type: "img", src: IMG + "cvoom-graph.webp", rot: "-2deg" },
    meta: [["Type", "Product · team"], ["Workflows", "2 LangGraph graphs"], ["Stack", "FastAPI · uvicorn"], ["Principle", "Never lies"]],
    stats: [["2", "agent workflows"], ["0", "auto-submits"], ["3", "layers of fact-check"]],
    sections: [
      ["How it works", [
        "Discovery graph: fetch job sources → filter by rules → score the best with the model → update the knowledge base.",
        "Application graph: tailor CV → fact check (retries on failure) → pause for your review → render files. The pause is saved to disk, so it survives restarts.",
        "A knowledge base tracks your progress, weak points and the positions you actually fit."
      ]],
      ["Keeping CVs truthful", [
        "Names, employers, titles and dates are copied from your profile by code — the model only writes the wording.",
        "Code checks every draft for skills, technologies and numbers that aren't in your profile.",
        "A second model pass compares each rewritten bullet with its original, looking for inflated claims.",
        "Personal contact details stay local and are added by code, never sent to the model after the first read."
      ]]
    ],
    gallery: [IMG + "cvoom-graph.webp"],
    links: []
  },
  {
    id: "marscrew",
    tab: "Project 03", date: "Nov 2026 · NASA Space Apps",
    title: "Mars Crew",
    line: "A 2D co-op game for ages 7–12: keep a Mars outpost alive through solar flares that really happened. English & Arabic.",
    role: "game dev, video & voice-over · team Wr2 3enab",
    tags: ["JavaScript", "HTML5 Canvas", "NASA data", "i18n", "Node video pipeline"],
    bg: "#2d4fd6", fg: "#ffffff", tab_bg: "#ff4d8d", tab_fg: "#fff",
    media: { type: "video", src: "assets/video/mars-crew-trailer.mp4", poster: IMG + "wr2-collage.webp", rot: "2deg" },
    media2: { src: IMG + "wr2-team.webp" },
    meta: [["Event", "NASA Space Apps 2026"], ["Players", "1–4 co-op"], ["Languages", "English · Arabic"], ["Award", "Galactic Problem Solver"]],
    stats: [["4", "player roles"], ["99s", "project video"], ["30s", "trailer, music in code"]],
    sections: [
      ["The idea", [
        "Each player owns one part of the mission — Engineer, Farmer, Doctor, Mission Control — so trade-offs become real arguments between players.",
        "There's never enough power: whatever one player gets, another loses. Every second day the crew votes on a dilemma where both options cost something.",
        "Every job is a short mini-game, while real historical solar flares arrive. Warnings from Earth take real light-travel time."
      ]],
      ["Extra mile", [
        "The 99-second project video — voice-over, animated explainer scenes, game clips and subtitles — is generated from code.",
        "The 30-second trailer has music composed in code with every cut on the beat.",
        "Zero install: open index.html and play."
      ]]
    ],
    gallery: [IMG + "wr2-cover.webp", IMG + "wr2-collage.webp"],
    links: []
  },
  {
    id: "astro",
    tab: "Project 04", date: "Oct 2025 · NASA Space Apps",
    title: "AstroVision",
    line: "An AI platform that detects exoplanets from Kepler, K2 and TESS mission data — with an explorer mode for students and a research mode for scientists.",
    role: "frontend developer",
    tags: ["React", "TypeScript", "Tailwind", "Streamlit", "Python ML"],
    bg: "#14101f", fg: "#f5f4ef", tab_bg: "#f2c230", tab_fg: "#151515",
    media: { type: "img", src: IMG + "astro-landing2.webp", rot: "-2deg" },
    media2: { src: IMG + "astro-planet.webp" },
    meta: [["Event", "NASA Space Apps 2025"], ["Role", "Frontend"], ["Models", "Kepler · K2 · TESS"], ["Live", "Vercel"]],
    stats: [["99.6%", "confidence on a confirmed sample"], ["104", "feature Kepler model"], ["2", "modes: explore & research"]],
    sections: [
      ["What it does", [
        "Explorer mode teaches the transit method and machine learning with scroll-driven storytelling — for students and enthusiasts.",
        "Research mode lets you pick a mission model, load or edit real samples, and get a prediction with confidence and probability charts.",
        "A planet browser shows orbital period, radius, magnitude and mission for each candidate, with NASA's Eyes on Exoplanets embedded."
      ]],
      ["What I built", [
        "Responsive React + TypeScript UI with reusable components and Tailwind, tuned for performance on a heavy space-themed design.",
        "The prediction flow UI wired to the Streamlit/Python models."
      ]]
    ],
    gallery: [IMG + "astro-home.webp", IMG + "astro-grid.webp", IMG + "astro-score.webp", IMG + "astro-ml.webp", IMG + "astro-try.webp", IMG + "astro-overview.webp"],
    links: [["Live demo ↗", "https://nasa-project-astro-vision.vercel.app"], ["GitHub ↗", "https://github.com/Omar-Oom/NasaProject_AstroVision"]]
  },
  {
    id: "snaplan",
    tab: "Project 05", date: "Sep 2025 · Verto Wave internship",
    title: "SnaPlan",
    line: "An event management system for organizers, admins and attendees — from drafting an event to booking a seat.",
    role: "backend developer · REST API",
    tags: ["ASP.NET Core 8", "EF Core", "SQL Server", "REST", "Swagger", "React"],
    bg: "#1fa463", fg: "#ffffff", tab_bg: "#151515", tab_fg: "#fff",
    media: { type: "img", src: IMG + "snap-booked.webp", rot: "2deg" },
    media2: { src: IMG + "snap-api.webp" },
    meta: [["Type", "Internship project"], ["Role", "Backend"], ["Stack", ".NET 8 · EF Core"], ["Users", "3 roles"]],
    stats: [["3", "user roles"], ["8.0", "ASP.NET Core"], ["REST", "Swagger-documented"]],
    sections: [
      ["What it does", [
        "Organizers draft events, add sessions and speakers, and submit them for review.",
        "Admins approve or reject submissions and watch every event from a status dashboard.",
        "Attendees explore events, book them and track their bookings."
      ]],
      ["What I built", [
        "Server-side logic and RESTful APIs for users, events, sessions and speakers in a layered architecture.",
        "Relational data model with Entity Framework Core, focusing on consistency, security and scalability.",
        "Worked with the frontend team to integrate APIs and business logic end-to-end."
      ]]
    ],
    gallery: [IMG + "snap-dash.webp", IMG + "snap-submitted.webp", IMG + "snap-detail.webp", IMG + "snap-code.webp"],
    links: [["GitHub ↗", "https://github.com/Omar-Oom/Snapplan"]]
  },
  {
    id: "atlas",
    tab: "Project 06", date: "2026",
    title: "Atlas",
    line: "A bilingual AI reading notebook: select a passage and it draws a grounded sketch, explains it, and links it to everything else you've read.",
    role: "solo · research + full-stack",
    tags: ["Python", "PaddleOCR", "Knowledge graphs", "React", "6 LLM providers"],
    bg: "#f3e0a6", fg: "#151515", tab_bg: "#ff5a36", tab_fg: "#fff",
    media: { type: "atlas", rot: "-2deg" },
    meta: [["Type", "Research project"], ["Languages", "English · Arabic"], ["Phases", "0 → v3 done"], ["Rule", "Cite everything"]],
    stats: [["6", "model providers"], ["EN+AR", "OCR & alignment"], ["0", "image models"]],
    sections: [
      ["The idea", [
        "Read → select a passage → Visualize · Explain · Note · Ask → edit it on a notebook page beside the book → explore its Connections.",
        "Every sketch element, note and link cites its source sentence. What the text doesn't say is marked as unspecified, never invented.",
        "No image model draws anything: sketches are structured specs checked against the text and rendered by code."
      ]],
      ["Under the hood", [
        "Ingestion from PDF/Markdown with OCR routed by measured character error rate.",
        "Concept and relation extraction into a knowledge graph, graph layout and deterministic rendering.",
        "A validation agent, gold-free metrics, and cross-language alignment for parallel English/Arabic sections."
      ]]
    ],
    gallery: [],
    links: []
  }
];

/* ---------------- HELPERS ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches && !location.search.includes("motion");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function splitChars(el) {
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.innerHTML = [...text].map(c => c === " " ? " " : `<span class="ch" aria-hidden="true">${c}</span>`).join("");
  return $$(".ch", el);
}

/* ---------------- BUILD WORK CARDS ---------------- */
function atlasArt() {
  return `<svg viewBox="0 0 640 400" class="atlas-art" style="width:100%;aspect-ratio:16/10;background:#fbf7ea;display:block">
    <defs><pattern id="ln" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 19.5H20" stroke="#0001"/></pattern></defs>
    <rect width="640" height="400" fill="url(#ln)"/>
    <rect x="24" y="24" width="270" height="352" fill="#fff" stroke="#151515" stroke-width="2"/>
    ${[60,80,100,120,140,180,200,220,240,280,300,320].map((y,i)=>`<rect x="44" y="${y}" width="${[220,200,230,180,140,230,210,150,200,226,190,120][i]}" height="7" rx="3" fill="#15151522"/>`).join("")}
    <rect x="40" y="134" width="170" height="20" fill="#f2c23088"/>
    <path d="M210 144 C 270 140, 300 110, 352 104" stroke="#ff5a36" stroke-width="2.5" fill="none" stroke-dasharray="5 5" class="atlas-link"/>
    <g class="atlas-nodes">
      <circle cx="420" cy="100" r="34" fill="#b6e6cd" stroke="#151515" stroke-width="2"/><text x="420" y="105" text-anchor="middle" font-family="Gochi Hand" font-size="17">Nile</text>
      <circle cx="560" cy="160" r="30" fill="#ffc4d8" stroke="#151515" stroke-width="2"/><text x="560" y="165" text-anchor="middle" font-family="Gochi Hand" font-size="16">flood</text>
      <circle cx="470" cy="260" r="38" fill="#c9d4ff" stroke="#151515" stroke-width="2"/><text x="470" y="265" text-anchor="middle" font-family="Gochi Hand" font-size="16">farming</text>
      <circle cx="580" cy="320" r="26" fill="#f8df84" stroke="#151515" stroke-width="2"/><text x="580" y="325" text-anchor="middle" font-family="Gochi Hand" font-size="14">النيل</text>
      <path d="M450 116 L 532 150 M548 188 L 494 228 M500 286 L 558 308 M424 134 L 456 222" stroke="#151515" stroke-width="2" fill="none"/>
    </g>
    <text x="330" y="372" font-family="Space Mono" font-size="12" fill="#151515">↳ cites: p.12, line 4</text>
  </svg>`;
}

function buildCards() {
  const stack = $("#stack");
  stack.innerHTML = PROJECTS.map((p, i) => {
    let media;
    if (p.media.type === "video") {
      media = `<div class="card__shot" style="--rot:${p.media.rot}"><video src="${p.media.src}" poster="${p.media.poster}" muted loop playsinline preload="metadata" data-autoplay></video></div>`;
    } else if (p.media.type === "atlas") {
      media = `<div class="card__shot" style="--rot:${p.media.rot}">${atlasArt()}</div>`;
    } else {
      media = `<div class="card__shot" style="--rot:${p.media.rot}"><img src="${p.media.src}" alt="${p.title} screenshot" loading="lazy" /></div>`;
    }
    const media2 = p.media2 ? `<div class="card__shot card__shot--2"><img src="${p.media2.src}" alt="" loading="lazy" /></div>` : "";
    const links = p.links.map(([t, h]) => `<a class="card__link" href="${h}" target="_blank" rel="noopener">${t}</a>`).join("");
    return `
    <article class="card" style="--i:${i}; --bg:${p.bg}; --fg:${p.fg}; --tab:${p.tab_bg}; --tabc:${p.tab_fg}" data-project="${p.id}">
      <div class="card__tab">✦ ${p.tab}</div>
      <div class="card__body" data-cursor="open">
        <div class="card__bignum">0${i + 1}</div>
        <div class="card__info">
          <div class="card__date">${p.date}</div>
          <h3 class="card__title">${p.title}</h3>
          <p class="card__line">${p.line}</p>
          <div class="card__role">↳ ${p.role}</div>
          <div class="card__tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
          <div class="card__links"><button class="card__link" data-open="${p.id}">View project ↗</button>${links}</div>
        </div>
        <div class="card__media">${media}${media2}</div>
      </div>
    </article>`;
  }).join("");
}

/* ---------------- MODAL ---------------- */
let lenis;
function openModal(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  const hero = p.media.type === "video"
    ? `<video src="${p.media.src}" poster="${p.media.poster}" controls autoplay muted loop playsinline></video>`
    : p.media.type === "atlas" ? atlasArt() : `<img src="${p.media.src}" alt="${p.title}" />`;
  $("#modalBody").innerHTML = `
    <span class="m__tab" style="--tab:${p.tab_bg};--tabc:${p.tab_fg}">✦ ${p.tab} · ${p.date}</span>
    <h2 class="m__title">${p.title}</h2>
    <p class="m__line">${p.line}</p>
    <div class="m__meta">${p.meta.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join("")}</div>
    <div class="m__hero">${hero}</div>
    <div class="m__stats">${p.stats.map(([b, s], i) => `<div class="m__stat" style="background:${["#c9d4ff", "#f8df84", "#bfe9c9"][i % 3]}"><b>${b}</b><small>${s}</small></div>`).join("")}</div>
    ${p.sections.map(([h, items]) => `<div class="m__h">${h}</div><ul class="m__list">${items.map(t => `<li>${t}</li>`).join("")}</ul>`).join("")}
    <div class="m__h">Built with</div>
    <div class="card__tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
    ${p.gallery.length ? `<div class="m__h">Screens</div><div class="m__gallery">${p.gallery.map(g => `<img src="${g}" alt="" loading="lazy" />`).join("")}</div>` : ""}
    <div class="m__links">${p.links.map(([t, h], i) => `<a class="btn ${i ? "btn--y" : "btn--dark"}" href="${h}" target="_blank" rel="noopener">${i ? "" : '<span class="btn__sq">↗</span>'}${t}</a>`).join("") || `<span class="hand" style="font-size:20px">repo is private — <a href="#contact" data-close style="text-decoration:underline">ask me for a demo</a> ✌️</span>`}</div>
  `;
  const modal = $("#modal");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  $("#modalPanel").scrollTop = 0;
  lenis && lenis.stop();
  gsap.to(".modal__backdrop", { opacity: 1, duration: .4 });
  gsap.fromTo("#modalPanel", { xPercent: 100 }, { xPercent: 0, duration: .7, ease: "expo.out" });
  gsap.from("#modalBody > *", { y: 30, opacity: 0, stagger: .04, duration: .6, delay: .2, ease: "power3.out" });
  $(".modal__close").focus();
}
function closeModal() {
  const modal = $("#modal");
  if (!modal.classList.contains("is-open")) return;
  gsap.to(".modal__backdrop", { opacity: 0, duration: .3 });
  gsap.to("#modalPanel", {
    xPercent: 100, duration: .5, ease: "expo.in", onComplete: () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      $("#modalBody").innerHTML = "";
      lenis && lenis.start();
    }
  });
}

/* ---------------- CURSOR ---------------- */
function initCursor() {
  if (!finePointer) return;
  const c = $("#cursor"), d = $("#cursorDot"), label = $("#cursorLabel");
  const xTo = gsap.quickTo(c, "x", { duration: .45, ease: "power3" });
  const yTo = gsap.quickTo(c, "y", { duration: .45, ease: "power3" });
  const dx = gsap.quickTo(d, "x", { duration: .08 });
  const dy = gsap.quickTo(d, "y", { duration: .08 });
  gsap.set([c, d], { opacity: 0 });
  window.addEventListener("mousemove", () => gsap.to([c, d], { opacity: 1, duration: .3 }), { once: true });
  window.addEventListener("mousemove", e => { xTo(e.clientX); yTo(e.clientY); dx(e.clientX); dy(e.clientY); });

  document.addEventListener("mouseover", e => {
    const t = e.target;
    c.classList.remove("is-hover", "is-label", "is-drag");
    if (t.closest(".drag")) { c.classList.add("is-drag"); label.textContent = "drag"; }
    else if (t.closest("a, button")) { c.classList.add("is-hover"); label.textContent = ""; }
    else if (t.closest("[data-cursor='open']")) { c.classList.add("is-label"); label.textContent = "open ↗"; }
    else if (t.closest("[data-cursor='zoom']")) { c.classList.add("is-label"); label.textContent = "zoom +"; }
    else label.textContent = "";
  });
}

/* ---------------- MAGNETIC ---------------- */
function initMagnetic() {
  if (!finePointer || reduce) return;
  $$(".magnetic").forEach(el => {
    const xTo = gsap.quickTo(el, "x", { duration: .5, ease: "elastic.out(1,.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: .5, ease: "elastic.out(1,.4)" });
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * .3);
      yTo((e.clientY - r.top - r.height / 2) * .4);
    });
    el.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
  });
}

/* ---------------- LOADER ---------------- */
function runLoader() {
  return new Promise(resolve => {
    const wrap = $("#loaderPixels");
    const cols = window.innerWidth < 700 ? 8 : 16;
    const rows = Math.ceil(window.innerHeight / (window.innerWidth / cols));
    wrap.style.setProperty("--cols", cols);
    wrap.innerHTML = "<span></span>".repeat(cols * rows);
    document.body.classList.add("is-loading");

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => { $("#loader").remove(); document.body.classList.remove("is-loading"); }
    });
    tl.from(".loader__name", { yPercent: 40, opacity: 0, duration: .6, ease: "power3.out" })
      .to(counter, {
        v: 100, duration: 1.4, ease: "power2.inOut",
        onUpdate: () => { $("#loaderCount").textContent = Math.round(counter.v); }
      }, "<")
      .to(".loader__inner", { opacity: 0, scale: .9, duration: .3 })
      .add(() => resolve(), "-=0.1")
      .to(".loader__pixels span", {
        scale: 0, duration: .35, ease: "power2.in",
        stagger: { amount: .7, from: "random", grid: [rows, cols] }
      }, "-=0.1");
  });
}

/* ---------------- HERO INTRO ---------------- */
function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  const rect = $(".hero__rect path");
  const len = rect.getTotalLength();
  gsap.set(rect, { strokeDasharray: len, strokeDashoffset: len });
  $$(".arrow path, .squiggle path").forEach(p => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); });

  tl.from(".nav", { yPercent: -150, opacity: 0, duration: 1 })
    .from("#heroName span", { yPercent: 110, rotate: () => gsap.utils.random(-25, 25), opacity: 0, stagger: .07, duration: 1.1, ease: "back.out(1.7)" }, "-=.7")
    .from(".hero__mynameis", { y: 20, opacity: 0, duration: .6 }, "-=.8")
    .to(".squiggle path", { strokeDashoffset: 0, duration: .6 }, "-=.4")
    .to(rect, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, "-=.9")
    .from(".hero__stage > .sticker", { scale: 0, rotate: () => gsap.utils.random(-40, 40), duration: .8, stagger: .08, ease: "back.out(2.2)" }, "-=.8")
    .to(".arrow path", { strokeDashoffset: 0, duration: .5, stagger: .1 }, "-=.5")
    .from(".hero__status", { y: 10, opacity: 0, duration: .5 }, "-=.4")
    .from(".hero__headline .line > span", { yPercent: 110, duration: 1, stagger: .12 }, "-=.6")
    .from(".avatar", { scale: 0, duration: .8, stagger: .1, ease: "back.out(2)" }, "-=.8")
    .from(".hero__ctas > *", { y: 20, opacity: 0, stagger: .08, duration: .6 }, "-=.6")
    .from(".hero__scroll", { opacity: 0, duration: .6 }, "-=.3");

  // letters wiggle on hover
  $$("#heroName span").forEach(s => {
    s.addEventListener("mouseenter", () => {
      gsap.fromTo(s, { y: 0, rotate: 0 }, { keyframes: [{ y: -28, rotate: gsap.utils.random(-14, 14), duration: .18 }, { y: 0, rotate: 0, duration: .6, ease: "bounce.out" }] });
      s.style.color = ["#ff4d8d", "#2d4fd6", "#1fa463", "#f2c230"][Math.floor(Math.random() * 4)];
      setTimeout(() => { s.style.color = ""; }, 700);
    });
  });
}

/* ---------------- PARALLAX MOUSE ---------------- */
function initMouseParallax() {
  if (!finePointer || reduce) return;
  const items = $$(".avatar, .hero__stage > .sticker").map(el => ({
    el, depth: +el.dataset.depth || gsap.utils.random(-18, 18),
    x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" }),
    y: gsap.quickTo(el, "y", { duration: 1, ease: "power3" })
  }));
  $(".hero").addEventListener("mousemove", e => {
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    items.forEach(i => { if (!i.el.dataset.dragged) { i.x(nx * i.depth); i.y(ny * i.depth); } });
  });
}

/* ---------------- DRAGGABLES ---------------- */
function initDrag() {
  $$(".drag").forEach(el => {
    Draggable.create(el, {
      type: "x,y",
      bounds: el.closest("section"),
      inertia: false,
      onPress() { el.dataset.dragged = "1"; gsap.to(el, { scale: 1.08, rotate: 0, duration: .25, zIndex: 50 }); },
      onRelease() {
        gsap.to(el, { scale: 1, rotate: gsap.utils.random(-7, 7), duration: .6, ease: "elastic.out(1,.4)" });
      }
    });
  });
}

/* ---------------- SCROLL ANIMATIONS ---------------- */
function initScroll() {
  gsap.registerPlugin(ScrollTrigger);

  // hero leaves: name scales & fades
  gsap.to(".hero__stage", {
    yPercent: -12, opacity: .2, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  // marquee — infinite + speed by scroll velocity
  const track = $("#marquee");
  track.innerHTML += track.innerHTML;
  const loop = gsap.to(track, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
  ScrollTrigger.create({
    onUpdate: self => {
      const v = self.getVelocity();
      gsap.to(loop, { timeScale: (self.direction) * Math.min(1 + Math.abs(v) / 300, 6), duration: .2, overwrite: true });
      gsap.to(loop, { timeScale: self.direction, duration: 1, delay: .2 });
    }
  });

  // about text — words light up while scrolling
  const at = $("#aboutText");
  at.innerHTML = at.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
  gsap.to("#aboutText .w", {
    opacity: 1, stagger: .05, ease: "none",
    scrollTrigger: { trigger: at, start: "top 80%", end: "bottom 45%", scrub: true }
  });
  gsap.from(".about__tag", { scale: 0, rotate: -20, duration: .8, ease: "back.out(2)", scrollTrigger: { trigger: ".about__tag", start: "top 85%" } });
  gsap.from(".about__kicker", { opacity: 0, x: -30, duration: .8, scrollTrigger: { trigger: ".about", start: "top 75%" } });

  // polaroids float in & rotate with scroll
  $$(".polaroid").forEach((p, i) => {
    const r = +p.dataset.rot;
    gsap.fromTo(p, { y: 160, rotate: r * 3, opacity: 0 }, {
      y: 0, rotate: r, opacity: 1, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: p, start: "top 90%" }
    });
    gsap.to(p.querySelector("img"), { scale: 1.08, ease: "none", scrollTrigger: { trigger: p, scrub: true } });
  });

  // chips pop
  gsap.from("#chips > *", {
    scale: 0, rotate: () => gsap.utils.random(-30, 30), duration: .7, stagger: .06, ease: "back.out(2.5)",
    scrollTrigger: { trigger: "#chips", start: "top 88%" }
  });

  // sticky notes + counters
  gsap.from(".note", {
    y: 80, rotate: () => gsap.utils.random(-20, 20), opacity: 0, duration: 1, stagger: .1, ease: "back.out(1.4)",
    scrollTrigger: { trigger: "#notes", start: "top 85%" }
  });
  $$(".note b[data-count]").forEach(b => {
    const end = +b.dataset.count, o = { v: 0 };
    gsap.to(o, {
      v: end, duration: 1.6, ease: "power2.out",
      onUpdate: () => b.textContent = Math.round(o.v),
      scrollTrigger: { trigger: b, start: "top 90%" }
    });
  });

  // split titles — letters drop in
  $$(".split-title").forEach(t => {
    const chars = splitChars(t);
    gsap.from(chars, {
      yPercent: 120, rotate: () => gsap.utils.random(-30, 30), opacity: 0, stagger: .035, duration: .9, ease: "back.out(1.8)",
      scrollTrigger: { trigger: t, start: "top 85%" }
    });
  });

  // stacked project cards
  const cards = $$(".card");
  cards.forEach((card, i) => {
    const body = card.querySelector(".card__body");
    gsap.from(card.querySelectorAll(".card__info > *"), {
      y: 40, opacity: 0, stagger: .06, duration: .8, ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 75%" }
    });
    gsap.from(card.querySelector(".card__shot"), {
      y: 120, rotate: 12, opacity: 0, duration: 1.1, ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 75%" }
    });
    const s2 = card.querySelector(".card__shot--2");
    if (s2) gsap.from(s2, { y: 140, rotate: -18, opacity: 0, duration: 1.1, delay: .15, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 70%" } });
    if (i < cards.length - 1) {
      gsap.to(body, {
        scale: () => 1 - (cards.length - i) * 0.025, filter: "brightness(.75)", ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top 85%", end: () => "top " + (92 + (i + 1) * 26) + "px", scrub: true }
      });
    }
  });

  // video autoplay only in view
  $$("video[data-autoplay]").forEach(v => {
    ScrollTrigger.create({ trigger: v, start: "top bottom", end: "bottom top", onToggle: s => s.isActive ? v.play().catch(() => { }) : v.pause() });
  });

  // atlas nodes pulse
  gsap.to(".atlas-nodes circle", { scale: 1.08, transformOrigin: "center", repeat: -1, yoyo: true, duration: 1.4, stagger: .2, ease: "sine.inOut" });
  gsap.to(".atlas-link", { strokeDashoffset: -40, repeat: -1, duration: 1.5, ease: "none" });

  // more list
  gsap.from(".more__item", { x: -40, opacity: 0, stagger: .07, duration: .7, scrollTrigger: { trigger: ".more__list", start: "top 85%" } });

  // timeline — line draws
  const tlPath = $("#tlPath");
  gsap.fromTo(".timeline__line", { clipPath: "inset(0 0 100% 0)" }, {
    clipPath: "inset(0 0 0% 0)", ease: "none",
    scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 60%", scrub: true }
  });
  $$(".tl").forEach(tl => {
    const left = tl.classList.contains("tl--l");
    gsap.from(tl.querySelector(".tl__card"), {
      x: innerWidth > 760 ? (left ? -120 : 120) : 60, rotate: left ? -8 : 8, opacity: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: tl, start: "top 80%" }
    });
    gsap.from(tl.querySelector(".tl__date"), { opacity: 0, y: 20, duration: .8, scrollTrigger: { trigger: tl, start: "top 80%" } });
  });

  // certificates: fan out on desktop, grid on mobile
  const deck = $("#certDeck"), certs = $$(".cert");
  if (innerWidth < 900) {
    deck.classList.add("is-grid");
    gsap.from(certs, { y: 60, opacity: 0, rotate: () => gsap.utils.random(-8, 8), stagger: .08, duration: .8, ease: "back.out(1.4)", scrollTrigger: { trigger: deck, start: "top 85%" } });
  } else {
    const mid = (certs.length - 1) / 2;
    gsap.set(certs, { rotate: (i) => (i - mid) * 2, y: (i) => i * 3, zIndex: (i) => i });
    gsap.timeline({ scrollTrigger: { trigger: deck, start: "top 85%", end: "center 55%", scrub: 1 } })
      .to(certs, { x: (i) => (i - mid) * 185, y: (i) => Math.pow(i - mid, 2) * 14, rotate: (i) => (i - mid) * 7, ease: "power2.out" });
    certs.forEach((c, i) => {
      c.addEventListener("mouseenter", () => gsap.to(c, { scale: 1.12, yPercent: -12, zIndex: 20, duration: .35, ease: "power3.out" }));
      c.addEventListener("mouseleave", () => gsap.to(c, { scale: 1, yPercent: 0, zIndex: i, duration: .35, ease: "power3.out" }));
    });
  }
  // lightbox
  const lb = $("#lightbox");
  certs.forEach(c => c.addEventListener("click", () => {
    $("#lightboxImg").src = c.querySelector("img").src;
    $("#lightboxImg").alt = c.querySelector("img").alt;
    $("#lightboxCap").textContent = c.querySelector("figcaption").textContent + "  ·  click anywhere to close";
    lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false");
    lenis && lenis.stop();
    gsap.fromTo("#lightboxImg", { scale: .7, rotate: -6, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: .6, ease: "back.out(1.6)" });
  }));
  const closeLb = () => { if (!lb.classList.contains("is-open")) return; lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); lenis && lenis.start(); };
  lb.addEventListener("click", closeLb);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

  // horizontal playground
  const pgTrack = $("#pgTrack");
  const getDist = () => pgTrack.scrollWidth - innerWidth;
  gsap.to(pgTrack, {
    x: () => -getDist(), ease: "none",
    scrollTrigger: {
      trigger: ".playground", start: "top top", end: () => "+=" + getDist(),
      pin: ".playground__pin", scrub: 1, invalidateOnRefresh: true, anticipatePin: 1
    }
  });
  $$(".pg").forEach((pg, i) => {
    gsap.to(pg, { y: i % 2 ? -40 : 40, ease: "none", scrollTrigger: { trigger: ".playground", start: "top top", end: () => "+=" + getDist(), scrub: true } });
  });
  gsap.from(".playground__title > *", { y: 40, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: ".playground", start: "top 70%" } });

  // contact
  gsap.from(".logo-chip", { y: 30, opacity: 0, rotate: () => gsap.utils.random(-20, 20), stagger: .05, duration: .6, ease: "back.out(2)", scrollTrigger: { trigger: ".logos", start: "top 88%" } });
  gsap.from("#smiley", { scale: 0, rotate: -180, duration: 1.2, ease: "back.out(1.6)", scrollTrigger: { trigger: "#smiley", start: "top 85%" } });
  gsap.from(".contact__card", { y: 80, rotate: 6, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".contact__card", start: "top 90%" } });
  gsap.from(".contact__sub", { opacity: 0, y: 20, duration: .8, scrollTrigger: { trigger: ".contact__sub", start: "top 90%" } });

  // nav active pill
  const pill = $("#navPill");
  const movePill = (id) => {
    const a = $(`#navLinks a[data-link="${id}"]`);
    if (!a) { gsap.to(pill, { width: 0, duration: .3 }); return; }
    gsap.to(pill, { x: a.offsetLeft, width: a.offsetWidth, duration: .5, ease: "expo.out" });
  };
  $$("[data-section]").forEach(sec => {
    ScrollTrigger.create({
      trigger: sec, start: "top 50%", end: "bottom 50%",
      onToggle: s => s.isActive && movePill(sec.dataset.section)
    });
  });
  movePill("home");

  // nav hides on scroll down, shows on up
  let navShown = true;
  ScrollTrigger.create({
    start: 200, end: "max",
    onUpdate: s => {
      const show = s.direction === -1;
      if (show !== navShown) { navShown = show; gsap.to(".nav", { yPercent: show ? 0 : -160, duration: .45, ease: "power3.out" }); }
    },
    onLeaveBack: () => { navShown = true; gsap.to(".nav", { yPercent: 0, duration: .45 }); }
  });
}

/* ---------------- SMILEY EYES ---------------- */
function initSmiley() {
  const eyes = $("#eyes"), sm = $("#smiley");
  if (!eyes) return;
  const ex = gsap.quickTo(eyes, "x", { duration: .4 }), ey = gsap.quickTo(eyes, "y", { duration: .4 });
  window.addEventListener("mousemove", e => {
    const r = sm.getBoundingClientRect();
    const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
    ex(Math.cos(a) * 12); ey(Math.sin(a) * 10);
  });
  // blink
  const blink = () => {
    gsap.to("#eyes ellipse", { scaleY: .1, transformOrigin: "center", duration: .08, yoyo: true, repeat: 1 });
    setTimeout(blink, gsap.utils.random(2000, 5000));
  };
  setTimeout(blink, 2500);
  sm.addEventListener("mouseenter", () => gsap.to(sm, { rotate: 15, scale: 1.1, duration: .5, ease: "elastic.out(1,.4)" }));
  sm.addEventListener("mouseleave", () => gsap.to(sm, { rotate: 0, scale: 1, duration: .5, ease: "elastic.out(1,.4)" }));
}

/* ---------------- MISC ---------------- */
function initMisc() {
  $("#year").textContent = new Date().getFullYear();

  // copy email
  const btn = $("#copyEmail");
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(btn.dataset.email); $("#copyState").textContent = "copied ✓"; }
    catch { window.location.href = "mailto:" + btn.dataset.email; }
    gsap.fromTo(btn, { scale: .96 }, { scale: 1, duration: .5, ease: "elastic.out(1,.4)" });
    setTimeout(() => $("#copyState").textContent = "copy", 1800);
  });

  // modal triggers
  document.addEventListener("click", e => {
    const open = e.target.closest("[data-open]");
    if (open) { e.preventDefault(); openModal(open.dataset.open); return; }
    if (e.target.closest("[data-close]")) { closeModal(); return; }
    const body = e.target.closest(".card__body");
    if (body && !e.target.closest("a")) openModal(body.closest(".card").dataset.project);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  // anchor links through lenis
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: id === "#home" ? 0 : -20, duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  }));
}

/* ---------------- BOOT ---------------- */
function initLenis() {
  if (reduce || typeof Lenis === "undefined") return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

window.addEventListener("DOMContentLoaded", async () => {
  gsap.registerPlugin(ScrollTrigger, Draggable);
  buildCards();
  initMisc();
  initCursor();
  window.scrollTo(0, 0);
  gsap.set(".hero__stage, .nav", { autoAlpha: 0 });
  await runLoader();
  gsap.set(".hero__stage, .nav", { autoAlpha: 1 });
  initLenis();
  heroIntro();
  initScroll();
  initMouseParallax();
  initDrag();
  initMagnetic();
  initSmiley();
  window.addEventListener("load", () => ScrollTrigger.refresh());
});
