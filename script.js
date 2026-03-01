const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const eventsEl = document.getElementById("eventsCount");
const attacksEl = document.getElementById("activeAttacksCount");
const regionsEl = document.getElementById("topRegions");

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const labels = Array.from({ length: 30 }, (_, i) => `${i}`);
const data = labels.map(() => randomInt(40, 180));

const ctx = document.getElementById("threatChart");
let chart;
if (ctx && window.Chart) {
  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Global Threat Events",
          data,
          borderColor: "#22d3ee",
          backgroundColor: "rgba(34,211,238,.15)",
          tension: 0.25,
          fill: true,
        },
      ],
    },
    options: {
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: "rgba(255,255,255,.08)" } },
      },
    },
  });
}

const regionPool = ["NA", "EU", "APAC", "LATAM", "MEA"];

function tick() {
  const next = randomInt(40, 220);
  const attacks = randomInt(2, 25);
  const top = regionPool.sort(() => Math.random() - 0.5).slice(0, 2).join(", ");
  if (eventsEl) eventsEl.textContent = String(next);
  if (attacksEl) attacksEl.textContent = String(attacks);
  if (regionsEl) regionsEl.textContent = top;
  if (chart) {
    chart.data.datasets[0].data.push(next);
    chart.data.datasets[0].data.shift();
    chart.update("none");
  }
}

setInterval(tick, 2000);
tick();
 
const track = document.getElementById("galleryTrack");
const viewport = document.querySelector(".gallery-viewport");
const nextBtn = document.getElementById("nextSlide");
const prevBtn = document.getElementById("prevSlide");
let slideIndex = 0;
let slideTimer;

function updateSlide() {
  if (!track) return;
  const w = viewport ? viewport.offsetWidth : 0;
  track.style.transform = `translateX(-${slideIndex * w}px)`;
}

function startAuto() {
  stopAuto();
  slideTimer = setInterval(() => {
    const total = track ? track.children.length : 0;
    slideIndex = total ? (slideIndex + 1) % total : 0;
    updateSlide();
  }, 4000);
}

function stopAuto() {
  if (slideTimer) clearInterval(slideTimer);
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    const total = track.children.length;
    slideIndex = (slideIndex + 1) % total;
    updateSlide();
  });
}
if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    const total = track.children.length;
    slideIndex = (slideIndex - 1 + total) % total;
    updateSlide();
  });
}

if (track) {
  track.addEventListener("mouseenter", stopAuto);
  track.addEventListener("mouseleave", startAuto);
  startAuto();
}
window.addEventListener("resize", updateSlide);
