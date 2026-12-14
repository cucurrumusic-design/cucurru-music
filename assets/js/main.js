/* Hadley Rentz — site behaviour */

/*
 * CONTACT FORM DELIVERY
 * GitHub Pages can't receive form submissions by itself.
 * - Leave FORM_ENDPOINT empty: "Send message" opens the visitor's email app
 *   with the message pre-filled, addressed to CONTACT_EMAIL.
 * - Or paste a form-service URL (for example a Formspree endpoint such as
 *   "https://formspree.io/f/abcdwxyz") and messages are posted there instead.
 */
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "cucurrumusic@gmail.com";

(function () {
  // Header shadow once the page scrolls
  const header = document.querySelector(".site-header");
  const onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const burger = document.querySelector(".burger");
  const label = burger && burger.querySelector(".visually-hidden");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    if (label) label.textContent = open ? "Close menu" : "Open menu";
  }
  if (burger) {
    burger.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
    document.querySelectorAll(".mobile-menu a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false);
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Contact form
  document.querySelectorAll("form.contact-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let firstBad = null;
      form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("has-error"); });
      form.querySelectorAll("[required]").forEach(function (input) {
        const v = input.value.trim();
        const bad = !v || (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        if (bad) {
          input.closest(".field").classList.add("has-error");
          input.setAttribute("aria-invalid", "true");
          if (!firstBad) firstBad = input;
        } else {
          input.removeAttribute("aria-invalid");
        }
      });
      if (firstBad) { firstBad.focus(); return; }

      const data = new FormData(form);
      const name = [data.get("first_name"), data.get("last_name")].filter(Boolean).join(" ");
      const success = function () {
        form.hidden = true;
        const done = form.parentElement.querySelector(".form-success");
        done.hidden = false;
        done.focus();
      };

      if (FORM_ENDPOINT) {
        fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(String(r.status)); success(); })
          .catch(function () { alert("Sorry, your message didn't send. Please email " + CONTACT_EMAIL + " instead."); });
        return;
      }

      const lines = ["Name: " + name, "Email: " + data.get("email")];
      if (data.get("phone")) lines.push("Phone: " + data.get("phone"));
      if (data.get("interest")) lines.push("Interested in: " + data.get("interest"));
      lines.push("", String(data.get("message") || ""));
      const subject = "Website inquiry from " + name + (data.get("interest") ? " — " + data.get("interest") : "");
      window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      success();
    });
  });
})();
