/* main.js - loaded on every page.
   Handles the footer year, the scroll animations, the accordion and the tabs. */

/* ---------- Footer year ---------- */
// The HTML already says 2026 so the page still reads fine without JavaScript.
// This swaps in the current year.
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

/* ---------- Scroll animation ---------- */
// Anything below the fold gets the .reveal class and fades in once it scrolls into view.
// IntersectionObserver is explained in MDN Web Docs (2024f).
// Things already on screen when the page loads are left alone so nothing flashes.
const revealTargets = document.querySelectorAll(".card, main h2, .gallery li, .side-box");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // only animate once
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(function (element) {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add("reveal");
      observer.observe(element);
    }
  });
}

/* ---------- Accordion (FAQ on the enquiry page) ---------- */
// The aria-expanded and aria-controls setup follows the W3C accordion pattern (W3C n.d.a).
// Each button controls the panel named in its aria-controls attribute.
// Only one panel is open at a time.
document.querySelectorAll(".accordion").forEach(function (accordion) {
  const buttons = accordion.querySelectorAll(".accordion-button");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const wasOpen = button.getAttribute("aria-expanded") === "true";

      // close everything first
      buttons.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });

      // then open this one, unless it was the one being closed
      if (!wasOpen) {
        button.setAttribute("aria-expanded", "true");
        document.getElementById(button.getAttribute("aria-controls")).hidden = false;
      }
    });
  });
});

/* ---------- Tabs (sizing, delivery and returns on the products page) ---------- */
// The roles and arrow key behaviour follow the W3C tabs pattern (W3C n.d.b).
document.querySelectorAll(".tabs").forEach(function (tabs) {
  const tabButtons = Array.from(tabs.querySelectorAll('[role="tab"]'));

  // show one tab and hide the others
  function selectTab(selected) {
    tabButtons.forEach(function (tab) {
      const isSelected = tab === selected;
      tab.setAttribute("aria-selected", isSelected);
      tab.tabIndex = isSelected ? 0 : -1; // only the active tab sits in the tab order
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !isSelected;
    });
  }

  tabButtons.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectTab(tab);
    });

    // left and right arrow keys move between tabs
    tab.addEventListener("keydown", function (event) {
      let next = null;
      if (event.key === "ArrowRight") next = tabButtons[(index + 1) % tabButtons.length];
      if (event.key === "ArrowLeft") next = tabButtons[(index - 1 + tabButtons.length) % tabButtons.length];
      if (next) {
        selectTab(next);
        next.focus();
      }
    });
  });
});
