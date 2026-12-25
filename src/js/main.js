(() => {
  const config = window.MOSVE_CONFIG || {};
  const notice = document.querySelector("#contact-notice");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  const header = document.querySelector("#site-header");
  const phone = String(config.phone || "").trim();
  const whatsapp = String(config.whatsapp || "").replace(/\D/g, "");
  const email = String(config.email || "").trim();
  const facebook = String(config.facebook || "").trim();
  let noticeTimer;

  const setUnavailable = (link, label, message) => {
    link.setAttribute("aria-label", label);
    link.addEventListener("click", (event) => {
      event.preventDefault();
      announce(message);
    });
  };

  const announce = (message) => {
    if (!notice) return;
    notice.textContent = message;
    notice.classList.add("is-visible");
    window.clearTimeout(noticeTimer);
    noticeTimer = window.setTimeout(() => notice.classList.remove("is-visible"), 5200);
  };

  // Contact links (phone / WhatsApp / email / Facebook)
  document.querySelectorAll('[data-contact="phone"]').forEach((link) => {
    if (phone) {
      link.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
      link.removeAttribute("aria-disabled");
      const label = link.querySelector("[data-phone-label]");
      if (label) label.textContent = phone;
    } else {
      setUnavailable(
        link,
        "Configura el teléfono en src/js/config.js para habilitar las llamadas",
        "Agrega el teléfono de MOSVE en src/js/config.js para activar las llamadas."
      );
    }
  });

  document.querySelectorAll('[data-contact="whatsapp"]').forEach((link) => {
    if (whatsapp) {
      link.href = `https://wa.me/${whatsapp}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
    } else {
      setUnavailable(
        link,
        "Configura WhatsApp en src/js/config.js para habilitar los mensajes",
        "Agrega el número de WhatsApp de MOSVE en src/js/config.js para activar los mensajes."
      );
    }
  });

  document.querySelectorAll('[data-contact="email"]').forEach((link) => {
    if (email) {
      link.href = `mailto:${email}`;
      link.removeAttribute("aria-disabled");
      const label = link.querySelector("[data-email-label]");
      if (label) label.textContent = email;
    } else {
      setUnavailable(
        link,
        "Configura el correo en src/js/config.js",
        "Agrega el correo de MOSVE en src/js/config.js para activar el envío de correos."
      );
    }
  });

  document.querySelectorAll('[data-contact="facebook"]').forEach((link) => {
    if (facebook) {
      link.href = facebook;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
    } else {
      setUnavailable(
        link,
        "Configura Facebook en src/js/config.js",
        "Agrega el enlace de Facebook de MOSVE en src/js/config.js."
      );
    }
  });

  // Mobile menu
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
      nav.classList.toggle("is-open", !expanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
        nav.classList.remove("is-open");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
        nav.classList.remove("is-open");
        menuToggle.focus();
      }
    });
  }

  // Header scroll state
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  // Reveal on scroll (stagger within groups)
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  const groups = new Map();
  revealItems.forEach((el) => {
    const parentKey = el.parentElement;
    const index = groups.get(parentKey) || 0;
    groups.set(parentKey, index + 1);
    if (!el.style.getPropertyValue("--reveal-delay")) {
      el.style.setProperty("--reveal-delay", `${Math.min(index * 90, 360)}ms`);
    }
  });

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  }

  // Footer year
  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Contact form -> WhatsApp / mailto (no backend)
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const customerPhone = String(formData.get("phone") || "").trim();
      const service = String(formData.get("service") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const body = `Hola, soy ${name}.\nMi teléfono: ${customerPhone}.\nServicio: ${service}.\n\n${message}`;
      const feedback = document.querySelector("#form-feedback");

      if (whatsapp) {
        window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
        if (feedback) feedback.textContent = "Se abrió WhatsApp con tu solicitud. Confirma el envío desde la aplicación.";
        form.reset();
      } else if (email) {
        window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Solicitud de asistencia - ${service}`)}&body=${encodeURIComponent(body)}`;
        if (feedback) feedback.textContent = "Se abrió tu aplicación de correo con la solicitud lista para enviar.";
      } else {
        if (feedback) feedback.textContent = "Para recibir solicitudes, configura el WhatsApp o correo de MOSVE en src/js/config.js.";
      }
    });
  }
})();
