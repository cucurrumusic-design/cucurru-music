/* Cucurru Music — site behaviour (header offset, mobile menu, accordion, forms). */

/*
 * FORM DELIVERY
 * GitHub Pages can't receive form submissions by itself.
 * - Leave FORM_ENDPOINT empty: "Submit" opens the visitor's email app with the
 *   message pre-filled, addressed to CONTACT_EMAIL.
 * - Or paste a form-service URL (for example a Formspree endpoint such as
 *   "https://formspree.io/f/abcdwxyz") and submissions are posted there instead.
 */
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "cucurrumusic@gmail.com";

(function () {
  const root = document.documentElement;
  const header = document.querySelector(".header");

  // Keep the first section clear of the overlaid header.
  function syncHeaderHeight() {
    if (header) root.style.setProperty("--header-h", header.getBoundingClientRect().height + "px");
  }
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeaderHeight);

  // Mobile menu
  const burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", function () {
      const open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.querySelector(".visually-hidden").textContent = open ? "Close Menu" : "Open Menu";
    });
    document.querySelectorAll(".mobile-menu a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu-open"); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) burger.click();
    });
  }

  // Accordion
  document.querySelectorAll(".accordion-item").forEach(function (item) {
    const btn = item.querySelector(".accordion-item__click-target");
    const panel = item.querySelector(".accordion-item__dropdown");
    btn.addEventListener("click", function () {
      const isOpen = item.classList.contains("open");
      if (isOpen) {
        panel.style.height = panel.scrollHeight + "px";
        void panel.offsetHeight; // commit the starting height before animating
        item.classList.remove("open");
        panel.style.height = "0px";
      } else {
        item.classList.add("open");
        panel.style.height = "0px";
        requestAnimationFrame(function () { panel.style.height = panel.scrollHeight + "px"; });
        panel.addEventListener("transitionend", function done() {
          if (item.classList.contains("open")) panel.style.height = "";
          panel.removeEventListener("transitionend", done);
        });
      }
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // Forms
  document.querySelectorAll("form.contact-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll(".form-item").forEach(function (fi) { fi.classList.remove("has-error"); });
      form.querySelectorAll("[required]").forEach(function (field) {
        if (!field.value.trim() || (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()))) {
          valid = false;
          field.closest(".form-item").classList.add("has-error");
        }
      });
      if (!valid) return;

      const data = new FormData(form);
      const name = [data.get("fname"), data.get("lname")].filter(Boolean).join(" ");
      const done = function () {
        form.hidden = true;
        form.parentElement.querySelector(".form-success").hidden = false;
      };

      if (FORM_ENDPOINT) {
        fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
          .catch(function () { alert("Sorry, your message could not be sent. Please email " + CONTACT_EMAIL + "."); });
        return;
      }

      const lines = [
        "Name: " + name,
        "Email: " + data.get("email"),
      ];
      if (form.querySelector("[name=newsletter]")) lines.push("Sign up for news and updates: " + (data.get("newsletter") ? "Yes" : "No"));
      lines.push("", String(data.get("message") || ""));
      const subject = "Website inquiry from " + name + " (" + (form.dataset.formName || "Contact") + ")";
      window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      done();
    });
  });
})();
