// Shared navigation and small accessibility enhancements.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      toggle.textContent = isOpen ? "×" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
        toggle.textContent = "☰";
      });
    });
  }

  const backTop = document.querySelector(".back-top");
  if (backTop) {
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("visible", window.scrollY > 450);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // Set the current year automatically in the footer.
  document.querySelectorAll("[data-current-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});


// Four independent automatic slideshows, with no visible controls or counters.
// Pauses when hovered, keyboard-focused, when the page is hidden, or when the
// visitor requests reduced motion. Activity photos remain available in a static
// list when reduced motion is enabled.
document.documentElement.classList.add("js-ready");
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-auto-slideshow]").forEach(setupAutoSlideshow);
});

function setupAutoSlideshow(carousel) {
  const slides = Array.from(carousel.querySelectorAll("[data-slide]"));
  if (!slides.length) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const showAllOnReducedMotion = carousel.hasAttribute("data-show-all-reduced-motion");
  let current = 0;
  let hovering = false;
  let focused = false;
  let timer = null;

  function show(index) {
    current = (index + slides.length) % slides.length;
    const staticGallery = motion.matches && showAllOnReducedMotion;
    carousel.classList.toggle("is-static", staticGallery);
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-current", i === current);
      slide.setAttribute("aria-hidden", String(!staticGallery && i !== current));
    });
  }

  function restart() {
    if (timer !== null) clearInterval(timer);
    timer = null;
    if (slides.length > 1 && !motion.matches && !hovering && !focused && !document.hidden) {
      timer = setInterval(() => show(current + 1), 6000);
    }
  }

  carousel.addEventListener("mouseenter", () => { hovering = true; restart(); });
  carousel.addEventListener("mouseleave", () => { hovering = false; restart(); });
  carousel.addEventListener("focusin", () => { focused = true; restart(); });
  carousel.addEventListener("focusout", event => {
    if (!carousel.contains(event.relatedTarget)) { focused = false; restart(); }
  });
  document.addEventListener("visibilitychange", restart);
  function motionChanged() { show(current); restart(); }
  if (motion.addEventListener) motion.addEventListener("change", motionChanged);
  else if (motion.addListener) motion.addListener(motionChanged);
  show(0);
  restart();
}
