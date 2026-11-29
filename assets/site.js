const header = document.querySelector(".header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
const mobile = matchMedia("(max-width: 959px)");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
nav.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (!link || !mobile.matches) return;

  setMenu(false);
  const section = document.getElementById(link.hash.slice(1));
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!header.contains(event.target) && menuButton.getAttribute("aria-expanded") === "true") {
    const navHadFocus = nav.contains(document.activeElement);
    setMenu(false);
    if (navHadFocus) menuButton.focus();
  }
});
mobile.addEventListener("change", () => setMenu(false));
header.classList.add("has-menu");
menuButton.hidden = false;

const lightbox = document.querySelector(".lightbox");
const lightboxTitle = lightbox.querySelector("h2");
const lightboxImage = lightbox.querySelector("img");
const lightboxPane = lightbox.querySelector(".lightbox-pane");
const zoomButton = lightbox.querySelector(".zoom-toggle");
let activeScreenshot;

function setZoom(zoomed) {
  zoomButton.setAttribute("aria-pressed", String(zoomed));
  zoomButton.textContent = zoomed ? "Уместить на экране" : "Увеличить";
  lightboxPane.classList.toggle("is-zoomed", zoomed);
  if (!zoomed) lightboxPane.scrollTo(0, 0);
}

if (typeof lightbox.showModal === "function") {
  for (const screenshot of document.querySelectorAll(".screenshot")) {
    screenshot.addEventListener("click", (event) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      activeScreenshot = screenshot;
      lightboxTitle.textContent = screenshot.dataset.title;
      lightboxImage.alt = screenshot.querySelector("img").alt;
      lightboxImage.src = screenshot.href;
      setZoom(false);
      lightbox.showModal();
      lightboxPane.scrollTo(0, 0);
    });
  }
  zoomButton.addEventListener("click", () => setZoom(!lightboxPane.classList.contains("is-zoomed")));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", () => activeScreenshot?.focus({ preventScroll: true }));
}

const surveyUrl = URL.canParse(siteConfig.surveyUrl) ? new URL(siteConfig.surveyUrl) : null;
if (surveyUrl && ["https://forms.yandex.ru", "https://forms.yandex.com"].includes(surveyUrl.origin)) {
  for (const link of document.querySelectorAll("[data-survey-link]")) {
    link.href = surveyUrl.href;
    link.hidden = false;
  }
  document.querySelector("#survey-status").hidden = true;
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("enter");
      observer.unobserve(target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll(".showcase-media").forEach((figure) => observer.observe(figure));
}
