(function () {
  "use strict";

  /* ---------- Tahun di footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");

  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]:not(.btn)'));

  function setActiveLink() {
    var scrollPos = window.scrollY + 120;
    var currentId = "";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }
  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* ---------- Skill bars ---------- */
  var skills = document.querySelectorAll(".skill");
  function animateSkills() {
    skills.forEach(function (skill) {
      var fill = skill.querySelector(".skill-fill");
      if (!fill) return;
      var level = skill.getAttribute("data-level") || "0";
      fill.style.width = level + "%";
    });
  }

  if ("IntersectionObserver" in window && skills.length) {
    var skillObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateSkills();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    var skillsWrap = document.querySelector(".skills-grid");
    if (skillsWrap) skillObserver.observe(skillsWrap);
  } else {
    animateSkills();
  }

  /* ---------- Contact form (client-side validation + mailto fallback) ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    var note = document.getElementById("formNote");

    function setError(field, message) {
      var wrap = field.closest(".field");
      var errorEl = wrap ? wrap.querySelector(".error") : null;
      if (wrap) wrap.classList.toggle("invalid", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
      return !message;
    }

    function validateField(field) {
      var value = field.value.trim();
      if (!value) {
        return setError(field, "Wajib diisi.");
      }
      if (field.type === "email") {
        var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        if (!emailOk) return setError(field, "Format email tidak valid.");
      }
      if (field.id === "message" && value.length < 10) {
        return setError(field, "Pesan minimal 10 karakter.");
      }
      return setError(field, "");
    }

    ["name", "email", "message"].forEach(function (id) {
      var field = document.getElementById(id);
      if (!field) return;
      field.addEventListener("blur", function () {
        validateField(field);
      });
      field.addEventListener("input", function () {
        if (field.closest(".field").classList.contains("invalid")) validateField(field);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("name");
      var email = document.getElementById("email");
      var message = document.getElementById("message");

      var ok = [name, email, message].map(validateField).every(Boolean);
      if (!ok) {
        if (note) {
          note.textContent = "Mohon perbaiki kolom yang ditandai.";
          note.classList.add("error-text");
        }
        return;
      }

      // Netlify Forms support: if deployed on Netlify, submit via fetch.
      // For local/static preview, fall back to opening the user's email client.
      if (note) {
        note.classList.remove("error-text");
        note.textContent = "Membuka aplikasi email kamu untuk mengirim pesan...";
      }

      var subject = encodeURIComponent("Pesan dari " + name.value.trim() + " — Website Portfolio");
      var body = encodeURIComponent(
        "Nama: " + name.value.trim() + "\nEmail: " + email.value.trim() + "\n\n" + message.value.trim()
      );
      window.location.href = "mailto:halo@alif.dev?subject=" + subject + "&body=" + body;

      setTimeout(function () {
        if (note) note.textContent = "Jika aplikasi email tidak terbuka, kirim langsung ke halo@alif.dev.";
      }, 800);

      form.reset();
    });
  }
})();
