/**
 * navbar.js — Injects nav + footer, handles scroll state,
 * active link, mobile drawer, and dark/light theme toggle.
 */

document.addEventListener("DOMContentLoaded", () => {
  injectNavbar();
  injectFooter();
  initThemeToggle();
  initScrollHandler();
  initActiveLinkHighlight();
  initMobileMenu();
});

/* ── Inject Navbar ── */
function injectNavbar() {
  const headerHtml = `
    <header class="header-nav" id="headerNav">
      <div class="nav-container">
        <a href="index.html" class="logo" aria-label="Sushrutha — Home">
          Sushrutha
          <span class="logo-dot"></span>
        </a>
        <nav class="nav-menu" id="navMenu" aria-label="Primary navigation">
          <a href="index.html"    class="nav-link" data-link="index.html">Home</a>
          <a href="about.html"    class="nav-link" data-link="about.html">About</a>
          <a href="portfolio.html" class="nav-link" data-link="portfolio.html">Portfolio</a>
          <a href="contact.html"  class="nav-link" data-link="contact.html">Contact</a>
        </nav>
        <div class="nav-actions">
          <button class="theme-toggle-btn" id="themeToggle" aria-label="Toggle colour theme">
            <svg class="sun-icon" style="display:none" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L19.42 4.58zM5.99 16.95l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0z"/>
            </svg>
            <svg class="moon-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10 0-4.7 3.3-8.6 7.8-9.7.6-.1 1.1.4 1 .9-.5 2.1.2 4.3 1.7 5.9 1.6 1.5 3.8 2.2 5.9 1.7.5-.1 1 .4.9 1-1.1 4.5-5 7.8-9.7 7.8-1.7.4-1.7.4-1.7.4z"/>
            </svg>
          </button>
          <a href="contact.html" class="cta-button">Hire Me</a>
          <button class="mobile-nav-toggle" id="mobileNavToggle" aria-label="Toggle navigation" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `;
  document.body.insertAdjacentHTML("afterbegin", headerHtml);
}

/* ── Inject Footer ── */
function injectFooter() {
  const year = new Date().getFullYear();
  const footerHtml = `
    <footer class="footer">
      <div class="container">
        <a href="index.html" class="logo footer-logo" aria-label="Sushrutha — Home">
          Sushrutha
          <span class="logo-dot"></span>
        </a>
        <nav class="footer-links" aria-label="Footer navigation">
          <a href="index.html"     class="footer-link">Home</a>
          <a href="about.html"     class="footer-link">About</a>
          <a href="portfolio.html" class="footer-link">Portfolio</a>
          <a href="contact.html"   class="footer-link">Contact</a>
        </nav>
        <p>&copy; ${year} Sushrutha Methuku. All rights reserved.</p>
      </div>
    </footer>
  `;
  document.body.insertAdjacentHTML("beforeend", footerHtml);
}

/* ── Scroll Handler ── */
function initScrollHandler() {
  const nav = document.getElementById("headerNav");
  if (!nav) return;
  const check = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };
  check();
  window.addEventListener("scroll", check, { passive: true });
}

/* ── Active Link ── */
function initActiveLinkHighlight() {
  const links = document.querySelectorAll(".nav-menu .nav-link");
  let page = window.location.pathname.split("/").pop() || "index.html";
  if (page === "") page = "index.html";
  links.forEach(link => {
    link.classList.toggle("active", link.getAttribute("data-link") === page);
  });
}

/* ── Mobile Menu ── */
function initMobileMenu() {
  const toggle = document.getElementById("mobileNavToggle");
  const menu   = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", e => {
    e.stopPropagation();
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });

  document.addEventListener("click", e => {
    if (menu.classList.contains("open") &&
        !menu.contains(e.target) &&
        !toggle.contains(e.target)) {
      menu.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ── Theme Toggle ── */
function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const sun  = btn.querySelector(".sun-icon");
  const moon = btn.querySelector(".moon-icon");

  const apply = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    sun.style.display  = theme === "light" ? "block" : "none";
    moon.style.display = theme === "light" ? "none"  : "block";
  };

  const saved = localStorage.getItem("theme");
  const pref  = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  let active  = saved || pref;

  apply(active);

  btn.addEventListener("click", () => {
    active = active === "dark" ? "light" : "dark";
    apply(active);
    localStorage.setItem("theme", active);
  });
}
