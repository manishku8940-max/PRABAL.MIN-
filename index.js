const loader = document.querySelector("#loader");
const progress = document.querySelector(".scroll-progress");
const glow = document.querySelector(".cursor-glow");
const canvas = document.querySelector("#hero-canvas");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let mouseX = 0;
let mouseY = 0;
let time = 0;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawLens() {
  time += 0.008;
  ctx.clearRect(0, 0, width, height);

  const cx = width / 2 + mouseX * 28;
  const cy = height / 2 + mouseY * 18;
  const radius = Math.min(width, height) * 0.18;

  const bg = ctx.createRadialGradient(cx, cy, radius * 0.2, width / 2, height / 2, Math.max(width, height) * 0.75);
  bg.addColorStop(0, "#1b1d20");
  bg.addColorStop(0.48, "#050505");
  bg.addColorStop(1, "#000000");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 44; i += 1) {
    const x = (Math.sin(i * 9.7 + time) * 0.5 + 0.5) * width;
    const y = (Math.cos(i * 7.2 + time * 0.8) * 0.5 + 0.5) * height;
    ctx.fillStyle = `rgba(255,255,255,${0.02 + (i % 5) * 0.008})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.8 + (i % 3) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(time * 0.4);
  ctx.scale(1, 0.82 + Math.sin(time) * 0.03);

  const lens = ctx.createRadialGradient(-radius * 0.35, -radius * 0.42, radius * 0.05, 0, 0, radius);
  lens.addColorStop(0, "#ffffff");
  lens.addColorStop(0.12, "#d7dde4");
  lens.addColorStop(0.34, "#6f7780");
  lens.addColorStop(0.58, "#171a1f");
  lens.addColorStop(1, "#030304");
  ctx.fillStyle = lens;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 2;
  for (let ring = 0; ring < 4; ring += 1) {
    ctx.strokeStyle = `rgba(255,255,255,${0.14 - ring * 0.025})`;
    ctx.beginPath();
    ctx.arc(0, 0, radius * (0.44 + ring * 0.16), 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.rotate(-time * 1.2);
  for (let blade = 0; blade < 8; blade += 1) {
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "rgba(255,255,255,0.035)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(radius * 0.85, radius * 0.06);
    ctx.lineTo(radius * 0.45, radius * 0.26);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(0, height * 0.74, width, 1);

  requestAnimationFrame(drawLens);
}

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.width = `${amount * 100}%`;
}

function animateCounters() {
  const stats = document.querySelectorAll("[data-count]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = "true";
      const end = Number(entry.target.dataset.count);
      const start = performance.now();

      function tick(now) {
        const progressValue = Math.min((now - start) / 2000, 1);
        const eased = 1 - Math.pow(1 - progressValue, 3);
        entry.target.textContent = Math.floor(end * eased).toLocaleString();
        if (progressValue < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }, { threshold: 0.45 });

  stats.forEach((stat) => observer.observe(stat));
}

function setupTilt() {
  const cards = document.querySelectorAll(".look-card");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function setupMagneticButtons() {
  const buttons = document.querySelectorAll(".magnetic");
  buttons.forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
      button.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "";
    });
  });
}

const CONTACT_EMAIL = "prabalpratap061@gmail.com";
const CONTACT_WHATSAPP = "917398200275"; // country code + 7398200275

function buildSummary(formData) {
  const services = formData.getAll("services");
  return [
    `Full Name: ${formData.get("name") || ""}`,
    `Email: ${formData.get("email") || ""}`,
    `Brand Name: ${formData.get("brand") || ""}`,
    `Website: ${formData.get("website") || ""}`,
    `Budget: ${formData.get("budget") || ""}`,
    `Project Type: ${formData.get("type") || ""}`,
    `Deliverables: ${formData.get("deliverables") || ""}`,
    `Timeline: ${formData.get("timeline") || ""}`,
    `Instagram Handle: ${formData.get("instagram") || ""}`,
    `Services: ${services.length ? services.join(", ") : "None"}`,
    "Message:",
    `${formData.get("message") || ""}`
  ].join("\n");
}

function setupForm() {
  const form = document.querySelector("#collab-form");
  const success = document.querySelector("#form-success");
  const errorBox = document.querySelector("#form-error");
  const fallback = document.querySelector("#form-fallback");
  const fallbackCopy = document.querySelector("#fallback-copy");
  const whatsappLink = document.querySelector("#whatsapp-fallback");
  const submitButton = form ? form.querySelector("button[type='submit']") : null;

  if (!form || !success || !fallback || !fallbackCopy) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const bodyText = buildSummary(formData);
    fallbackCopy.textContent = bodyText;

    if (whatsappLink) {
      whatsappLink.href = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(bodyText)}`;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    // FormSubmit.co delivers the email directly (no mail client required,
    // which is what was silently failing on GitHub Pages / mobile browsers
    // with no default mail app configured).
    formData.set("_subject", "New PRABAL Collaboration Request");
    formData.set("_template", "table");
    formData.set("_captcha", "false");

    let sent = false;
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData
      });
      sent = response.ok;
    } catch (err) {
      sent = false;
    }

    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "Send Collaboration Request";
    }

    if (sent) {
      success.classList.add("show");
      success.animate([
        { transform: "translateY(10px)", opacity: 0 },
        { transform: "translateY(0)", opacity: 1 }
      ], { duration: 420, easing: "ease-out" });
      form.reset();
    } else {
      // Network/delivery failed — show the manual fallback (email + WhatsApp)
      // with the prefilled summary so the user can still get in touch.
      if (errorBox) errorBox.classList.add("show");
      fallback.hidden = false;
      fallback.classList.add("show");
      fallbackCopy.hidden = false;
      fallbackCopy.classList.add("show");
    }
  });
}

window.addEventListener("mousemove", (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 2;

  if (glow) {
    glow.style.opacity = "1";
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", () => {
  resizeCanvas();
  updateProgress();
});

function hideLoader() {
  if (loader) {
    setTimeout(() => loader.classList.add("hide"), 1200);
  }
}

if (document.readyState === "complete") {
  // The "load" event may have already fired before this script ran
  // (common on fast-loading static hosts like GitHub Pages), which
  // left the loader stuck on screen forever.
  hideLoader();
} else {
  window.addEventListener("load", hideLoader);
}

function init() {
  resizeCanvas();
  drawLens();
  updateProgress();
  animateCounters();
  setupTilt();
  setupMagneticButtons();
  setupForm();
}

init();
