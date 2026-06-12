const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".nav-link[data-menu]");
const megaMenu = document.querySelector(".mega-menu");
const megaPanels = document.querySelectorAll(".mega-panel");
const solutionTabs = document.querySelectorAll("[data-solution-tab]");
const solutionViews = document.querySelectorAll("[data-solution-view]");
const brand = document.querySelector(".brand");
const brandLogo = document.querySelector(".brand-logo");
const contactForm = document.querySelector(".contact-form");
const year = document.querySelector("#year");
const desktopMenu = window.matchMedia("(min-width: 981px)");

year.textContent = new Date().getFullYear();

function showUploadedLogo() {
  if (brandLogo.naturalWidth > 0) {
    brand.classList.add("has-uploaded-logo");
  }
}

if (brandLogo.complete) {
  showUploadedLogo();
} else {
  brandLogo.addEventListener("load", showUploadedLogo);
}

function closeMegaMenu() {
  if (!megaMenu) {
    return;
  }

  megaMenu.classList.remove("is-open");
  navLinks.forEach((link) => {
    link.classList.remove("is-active");
    link.removeAttribute("aria-expanded");
  });
  megaPanels.forEach((panel) => panel.classList.remove("is-active"));
}

function openMegaMenu(menuName, activeLink) {
  if (!megaMenu) {
    return;
  }

  megaMenu.classList.add("is-open");
  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle("is-active", isActive);
    link.setAttribute("aria-expanded", String(isActive));
  });
  megaPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === menuName);
  });

  if (menuName === "solutions") {
    showSolutionView("products");
  }
}

function showSolutionView(viewName) {
  solutionTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.solutionTab === viewName);
  });
  solutionViews.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.solutionView === viewName);
  });
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    closeMegaMenu();
  });
}

if (siteNav) {
  siteNav.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (!link) {
      return;
    }

    if (link.matches(".nav-link[data-menu]") && desktopMenu.matches) {
      event.preventDefault();

      if (link.classList.contains("is-active") && megaMenu.classList.contains("is-open")) {
        closeMegaMenu();
        return;
      }

      openMegaMenu(link.dataset.menu, link);
      return;
    }

    if (desktopMenu.matches) {
      closeMegaMenu();
    } else if (menuToggle) {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      closeMegaMenu();
    }
  });
}

if (megaMenu) {
  megaMenu.addEventListener("click", (event) => {
    const solutionTab = event.target.closest("[data-solution-tab]");

    if (solutionTab) {
      showSolutionView(solutionTab.dataset.solutionTab);
      return;
    }

    if (event.target.closest("a")) {
      closeMegaMenu();
    }
  });
}

document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) {
    closeMegaMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMegaMenu();
  }
});

desktopMenu.addEventListener("change", () => {
  closeMegaMenu();
  if (siteNav && menuToggle) {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thanks. Replace this demo form with Formspree, Vercel Functions, or your email tool.");
  });
}
