
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // SIGNATURE INTRODUCTION
  // =====================================

  const intro = document.getElementById("intro");
  const site = document.getElementById("site");
  const skipButton = document.getElementById("skipIntro");

  const INTRO_KEY = "imadPortfolioIntroSeen";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let introTimer;

  function revealWebsite() {

    if (!intro || !site) return;

    clearTimeout(introTimer);

    intro.classList.add("finished");
    site.classList.add("visible");

    sessionStorage.setItem(INTRO_KEY, "true");

    // Remove intro after the fade finishes.
    window.setTimeout(() => {
      intro.remove();
    }, reducedMotion ? 0 : 1200);
  }

  const alreadySeen =
    sessionStorage.getItem(INTRO_KEY) === "true";

  if (alreadySeen || reducedMotion) {

    // No repeated introduction in this session.
    revealWebsite();

  } else {

    // Show the signature introduction.
    introTimer = window.setTimeout(() => {
      revealWebsite();
    }, 4300);

  }

  // Allow visitors to skip the introduction.
  if (skipButton) {
    skipButton.addEventListener("click", revealWebsite);
  }


  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );

      navLinks.classList.toggle("open", !isOpen);

    });

    // Close menu after selecting a section.
    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }


  // =====================================
  // AUTOMATIC COPYRIGHT YEAR
  // =====================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // =====================================
  // INITIALIZATION
  // =====================================

  console.info(
    "Imad Neziric Personal Portfolio initialized."
  );

});
