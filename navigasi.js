(() => {
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".menu-toggle");
  const glyph = toggle.querySelector("use");
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const mobile = window.matchMedia("(max-width: 48rem)");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    glyph.setAttribute("href", "assets/ikon.svg#" + (open ? "close" : "menu"));
    nav.classList.toggle("is-open", open);
  }

  document.documentElement.classList.add("js");
  toggle.hidden = false;
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    const wasOpen = nav.classList.contains("is-open");
    setMenu(false);
    if (wasOpen) {
      const heading = document.querySelector(link.hash + " h1, " + link.hash + " h2");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".masthead") && nav.classList.contains("is-open")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("focusin", event => {
    if (!event.target.closest(".masthead") && nav.classList.contains("is-open")) setMenu(false);
  });
  mobile.addEventListener("change", () => setMenu(false));

  let pending = false;
  function markSection() {
    pending = false;
    const threshold = Math.min(window.innerHeight * .36, 210);
    let index = 0;
    for (let i = 1; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top <= threshold) index = i;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
      index = sections.length - 1;
    }
    links.forEach((link, i) => {
      if (i === index) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function queueMark() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(markSection);
  }
  window.addEventListener("scroll", queueMark, { passive: true });
  window.addEventListener("resize", queueMark);
  window.addEventListener("load", queueMark);
  markSection();
})();
