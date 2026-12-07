const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");
const header = document.querySelector(".site-header");
const mobile = window.matchMedia("(max-width: 760px)");

let isFloating = false;

function updateHeader() {
  // Use separate thresholds so the bar doesn't flicker near the top.
  const shouldFloat = window.scrollY > (isFloating ? 20 : 48);
  if (shouldFloat !== isFloating) {
    header.classList.toggle("is-floating", shouldFloat);
    isFloating = shouldFloat;
  }
}

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("pageshow", updateHeader);
updateHeader();

// Touch browsers can defer :active while deciding whether a gesture is a scroll.
let pressedControl;

document.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" || !event.isPrimary) return;

  pressedControl = event.target.closest("button:not(:disabled), .button, .text-link, .site-nav a, .product-catalog summary, .hero-feature");
  pressedControl?.classList.add("is-pressed");
}, { passive: true });

function releaseControl(event) {
  if (event.pointerType !== "touch" || !event.isPrimary) return;

  pressedControl?.classList.remove("is-pressed");
  pressedControl = null;
}

document.addEventListener("pointerup", releaseControl, { passive: true });
document.addEventListener("pointercancel", releaseControl, { passive: true });

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}

menu.hidden = false;
menu.addEventListener("click", () => {
  const isOpen = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!isOpen));
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});

mobile.addEventListener("change", closeMenu);

function updateCurrentLocation() {
  const hash = window.location.hash || "#home";
  const location = hash === "#digihospital" ? "#products" : hash;
  navigation.querySelectorAll("a").forEach((link) => {
    if (link.hash === location) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("hashchange", updateCurrentLocation);
updateCurrentLocation();

const logoTrack = document.querySelector(".logo-track");
const logoToggle = document.querySelector(".marquee-toggle");
const logoCopy = logoTrack.firstElementChild.cloneNode(true);
logoCopy.setAttribute("aria-hidden", "true");
logoCopy.inert = true;
logoTrack.append(logoCopy);
logoTrack.classList.add("is-scrolling");
logoToggle.hidden = false;

logoToggle.addEventListener("click", () => {
  const isPaused = logoTrack.classList.toggle("is-paused");
  logoToggle.textContent = isPaused ? "Resume logos" : "Pause logos";
});

const services = {
  web: {
    interest: "Web development",
    features: ["Responsive websites and web applications", "Search and performance optimization", "Payment, CRM, and API integrations"],
  },
  software: {
    interest: "Custom software development",
    features: ["Software designed around your workflows", "Dashboards, reporting, and data exports", "Integrations with your existing systems"],
  },
  it: {
    interest: "IT outsourcing",
    features: ["Server and application monitoring", "Maintenance and security updates", "Dedicated technical assistance"],
  },
};

const serviceDialog = document.querySelector("#service-dialog");
const serviceSelect = document.querySelector("#service");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogFeatures = document.querySelector("#dialog-features");
const dialogInquiry = document.querySelector("#dialog-inquiry");

if (typeof serviceDialog.showModal === "function") {
  document.querySelectorAll("[data-service]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => {
      const service = services[button.dataset.service];
      const card = button.closest(".service-card");
      dialogTitle.textContent = card.querySelector("h3").textContent;
      dialogDescription.textContent = card.querySelector("p").textContent;
      dialogFeatures.replaceChildren(...service.features.map((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        return item;
      }));
      dialogInquiry.dataset.interest = service.interest;
      serviceDialog.showModal();
    });
  });
}

document.querySelectorAll("[data-interest], #dialog-inquiry").forEach((link) => {
  link.addEventListener("click", () => {
    serviceSelect.value = link.dataset.interest;
    if (serviceDialog.open) serviceDialog.close();
  });
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const name = fields.get("name").trim();
  const email = fields.get("email").trim();
  const phone = fields.get("phone").trim();
  const service = fields.get("service");
  const message = fields.get("message").trim();

  if (!name || !message) {
    formStatus.textContent = "Enter your name and a message to continue.";
    contactForm.elements[name ? "message" : "name"].focus();
    return;
  }

  const subject = service ? `System Solutions inquiry — ${service}` : "System Solutions inquiry";
  const contactDetails = [`Name: ${name}`, `Email: ${email}`];
  if (phone) contactDetails.push(`Phone: ${phone}`);
  const body = [message, "", ...contactDetails].join("\r\n");
  formStatus.textContent = "If your email app doesn’t open, email info@systsol.com directly.";
  window.location.href = `${contactForm.action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();
