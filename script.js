const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const themeText = document.querySelector(".theme-toggle-text");

const setTheme = (theme) => {
  document.body.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);

  if (themeToggle && themeText) {
    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    themeText.textContent = isDark ? "Light" : "Dark";
  }
};

const savedTheme = localStorage.getItem("portfolio-theme");
setTheme(savedTheme === "dark" ? "dark" : "light");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
  });
}

const revealItems = document.querySelectorAll(
  ".stats-band, .section, .contact-section, .project-card, .skills-grid span, .timeline article, .education-list article, .cert-grid a"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.transitionDelay = `${Math.min(index % 6, 5) * 70}ms`;
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll(".project-card, .cert-grid a").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", `${x}%`);
    card.style.setProperty("--my", `${y}%`);
  });
});

const cursorGlow = document.querySelector(".cursor-glow");
const cursorDot = document.querySelector(".cursor-dot");
let dotX = 0;
let dotY = 0;
let targetX = 0;
let targetY = 0;
let cursorFrame;
let cursorHideTimer;

const moveCursor = () => {
  dotX += (targetX - dotX) * 0.24;
  dotY += (targetY - dotY) * 0.24;

  if (cursorDot) {
    cursorDot.style.transform = `translate3d(${dotX - 4}px, ${dotY - 4}px, 0)`;
  }

  cursorFrame = requestAnimationFrame(moveCursor);
};

if (cursorGlow || cursorDot) {
  cursorFrame = requestAnimationFrame(moveCursor);

  window.addEventListener("pointermove", (event) => {
    document.body.classList.add("has-cursor");
    document.body.classList.add("cursor-moving");
    targetX = event.clientX;
    targetY = event.clientY;

    if (cursorGlow) {
      cursorGlow.style.transform = `translate3d(${event.clientX - 180}px, ${event.clientY - 180}px, 0)`;
    }

    window.clearTimeout(cursorHideTimer);
    cursorHideTimer = window.setTimeout(() => {
      document.body.classList.remove("cursor-moving");
    }, 520);
  });
}
