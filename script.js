// mobile nav toggle
const burger = document.getElementById("navBurger");
const navMobile = document.getElementById("navMobile");

if (burger && navMobile) {
  burger.addEventListener("click", () => {
    navMobile.classList.toggle("show");
  });

  navMobile.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navMobile.classList.remove("show"));
  });
}

// scroll reveal animation
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
} else {
  // fallback: show everything
  reveals.forEach((el) => el.classList.add("visible"));
}

// rotating highlight text in hero
const highlights = [
  "Interactive club & portfolio sites for student communities.",
  "AI-assisted tools that debug and explain code for developers.",
  "Mental health analytics dashboards powered by MySQL + Power BI.",
  "Express + React apps that turn messy data into clean UX."
];

const highlightTextEl = document.getElementById("highlightText");
let highlightIndex = 0;

function rotateHighlight() {
  if (!highlightTextEl) return;

  // fade out
  highlightTextEl.classList.remove("visible");

  setTimeout(() => {
    highlightIndex = (highlightIndex + 1) % highlights.length;
    highlightTextEl.textContent = highlights[highlightIndex];

    // fade in
    highlightTextEl.classList.add("visible");
  }, 250);
}

// initial text visible
highlightTextEl.classList.add("visible");

// rotate every 4 sec
setInterval(rotateHighlight, 4000);
