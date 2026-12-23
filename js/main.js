document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const toast = document.querySelector(".toast");
  let toastTimer;
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(value);
        if (toast) {
          toast.textContent = "Server address copied.";
          toast.classList.add("show");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
        }
      } catch {
        if (toast) {
          toast.textContent = "Copy unavailable — select the address manually.";
          toast.classList.add("show");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
        }
      }
    });
  });


  // Gentle scroll reveals on presentation pages only.
  // The interactive map and player guide intentionally remain static.
  const pageName = window.location.pathname.split("/").pop() || "index.html";
  const animatedPages = ["", "index.html", "houses.html", "factions.html"];

  if (animatedPages.includes(pageName)) {
    const revealTargets = [
      ...document.querySelectorAll(
        ".page-hero-inner, .intro-grid, .signature-card, " +
        ".world-preview-image, .world-preview-content, " +
        ".join-banner .section-heading, .role-card, " +
        ".dark-band-inner, .faction-panel, .faction-note, " +
        ".centered-actions, .content-section > .two-column, " +
        ".content-section > .section-heading"
      )
    ];

    revealTargets.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      if (element.matches(".signature-card")) {
        const cardIndex = [...element.parentElement.children].indexOf(element);
        if (cardIndex >= 0 && cardIndex <= 2) {
          element.classList.add(`scroll-reveal-delay-${cardIndex + 1}`);
        }
      }
      if (element.matches(".faction-panel, .role-card")) {
        const siblings = [...element.parentElement.children];
        const itemIndex = siblings.indexOf(element);
        element.classList.add(`scroll-reveal-delay-${(itemIndex % 3) + 1}`);
      }
    });

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

      revealTargets.forEach(element => revealObserver.observe(element));
    } else {
      revealTargets.forEach(element => element.classList.add("is-visible"));
    }
  }

});
