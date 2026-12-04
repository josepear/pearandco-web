/* ==========================================================================
   PEAR&CO — main.js
   Vanilla ES6+. Sin dependencias más allá de lottie-player (CDN).
   ========================================================================== */
(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ------------------------------------------------------------------------
     1. TEMA CLARO / OSCURO (localStorage)
     ------------------------------------------------------------------------ */
  const themeToggle = document.querySelector(".theme-toggle");
  const metaTheme = document.getElementById("meta-theme-color");

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const isLight = theme === "light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Cambiar a modo oscuro" : "Cambiar a modo claro"
      );
    }
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f3efe5" : "#08070d");
    }
    if (persist) {
      try {
        localStorage.setItem("pco-theme", theme);
      } catch (error) {
        /* almacenamiento no disponible */
      }
    }
  }

  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next, true);
    });
  }

  /* ------------------------------------------------------------------------
     2. HEADER: estado al hacer scroll + barra de progreso
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const progressBar = document.querySelector(".progress__bar");
  let scrollTicking = false;

  function onScroll() {
    const scrolled = window.scrollY > 16;
    if (header) header.classList.toggle("is-scrolled", scrolled);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  /* ------------------------------------------------------------------------
     3. MENÚ MÓVIL
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("nav");
  const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];

  function setMenu(open, restoreFocus) {
    if (!nav || !menuToggle) return;
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("nav-open", open);

    if (open) {
      window.setTimeout(() => {
        if (navLinks[0] && nav.classList.contains("is-open")) navLinks[0].focus();
      }, 250);
    } else if (restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.contains("is-open");
      setMenu(!isOpen, isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenu(false, false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false, true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 981 && nav.classList.contains("is-open")) {
        setMenu(false, false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. REVEAL AL HACER SCROLL (Intersection Observer)
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll("[data-reveal]"));

  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    revealElements.forEach((element) => element.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target;

          // Pequeño escalonado para listas de servicios.
          if (element.classList.contains("service")) {
            const siblings = Array.from(element.parentElement.children);
            const index = siblings.indexOf(element);
            element.style.transitionDelay = `${(index % 4) * 0.06}s`;
          }

          element.classList.add("is-revealed");
          observer.unobserve(element);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  /* ------------------------------------------------------------------------
     5. ROTADOR DEL HERO: comunicación / transformación digital / creatividad
     ------------------------------------------------------------------------ */
  const heroWords = Array.from(document.querySelectorAll(".hero__word"));

  if (heroWords.length > 1) {
    const originals = heroWords.map((word) => word.textContent.trim());
    const glyphs = "▓▒░<>/\\=+*#%&";
    let current = 0;

    function scramble(element, finalText, duration = 560) {
      const start = performance.now();
      const length = finalText.length;

      function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const revealed = Math.floor(progress * length);
        let output = "";

        for (let i = 0; i < length; i += 1) {
          const char = finalText[i];
          if (i < revealed || char === " " || char === "-") {
            output += char;
          } else {
            output += glyphs[Math.floor(Math.random() * glyphs.length)];
          }
        }

        element.textContent = output;

        if (progress < 1) {
          window.requestAnimationFrame(frame);
        } else {
          element.textContent = finalText;
        }
      }

      window.requestAnimationFrame(frame);
    }

    function rotateWords() {
      const previous = heroWords[current];
      previous.classList.remove("is-active");
      previous.textContent = originals[current];

      current = (current + 1) % heroWords.length;
      const next = heroWords[current];
      next.classList.add("is-active");

      if (reduceMotion.matches) {
        next.textContent = originals[current];
      } else {
        scramble(next, originals[current]);
      }
    }

    if (!reduceMotion.matches) {
      window.setInterval(rotateWords, 3800);
    }
  }

  /* ------------------------------------------------------------------------
     6. PARALLAX SUAVE
     ------------------------------------------------------------------------ */
  const parallaxElements = Array.from(document.querySelectorAll("[data-parallax]"));
  let parallaxTicking = false;

  function updateParallax() {
    const viewportCenter = window.innerHeight / 2;

    parallaxElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const speed = Number.parseFloat(element.dataset.parallax) || 0;
      const offset = (rect.top + rect.height / 2 - viewportCenter) * speed;
      element.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
    });

    parallaxTicking = false;
  }

  if (
    parallaxElements.length &&
    !reduceMotion.matches &&
    finePointer.matches &&
    window.innerWidth > 900
  ) {
    window.addEventListener(
      "scroll",
      () => {
        if (!parallaxTicking) {
          parallaxTicking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  /* ------------------------------------------------------------------------
     7. CURSOR PERSONALIZADO
     ------------------------------------------------------------------------ */
  if (finePointer.matches && !reduceMotion.matches && document.querySelector(".cursor")) {
    const cursor = document.querySelector(".cursor");
    const dot = cursor.querySelector(".cursor__dot");
    const ring = cursor.querySelector(".cursor__ring");
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let active = false;

    document.body.classList.add("has-cursor");

    function renderCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dot) {
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
      }
      if (ring) {
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
      }

      if (active) window.requestAnimationFrame(renderCursor);
    }

    document.addEventListener(
      "pointermove",
      (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        if (!active) {
          active = true;
          ringX = mouseX;
          ringY = mouseY;
          window.requestAnimationFrame(renderCursor);
        }

        const interactive = event.target.closest(
          "a, button, input, textarea, .service, .client, [data-cursor]"
        );
        cursor.classList.toggle("is-hover", Boolean(interactive) && event.target.tagName !== "INPUT" && event.target.tagName !== "TEXTAREA");
        if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") {
          cursor.classList.remove("is-hover");
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerdown", () => cursor.classList.add("is-down"));
    document.addEventListener("pointerup", () => cursor.classList.remove("is-down"));
  }

  /* ------------------------------------------------------------------------
     8. FORMULARIO (Formspree)
     ------------------------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form && status) {
    const submitButton = form.querySelector('button[type="submit"]');
    const submitLabel = submitButton ? submitButton.querySelector("span") : null;
    const endpoint = form.getAttribute("action") || "";
    const isConfigured = endpoint && !/TU_ID|REPLACE|EXAMPLE/i.test(endpoint);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      status.classList.remove("is-error");
      status.textContent = "";

      const honeypot = form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value) {
        form.reset();
        status.textContent = "Gracias. Hemos recibido tu mensaje.";
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (!isConfigured) {
        const name = form.querySelector("#name")?.value.trim() || "";
        const email = form.querySelector("#email")?.value.trim() || "";
        const message = form.querySelector("#message")?.value.trim() || "";
        const subject = encodeURIComponent(
          `Contacto web${name ? ` — ${name}` : ""}`
        );
        const body = encodeURIComponent(
          `Nombre: ${name}\nEmail: ${email}\n\n${message}`
        );

        const mailLink = document.createElement("a");
        mailLink.href = `mailto:info@pearandco.es?subject=${subject}&body=${body}`;
        mailLink.textContent = "Escríbenos por email";

        status.textContent = "El formulario está en modo demostración. ";
        status.append(mailLink, " y te responderemos en breve.");
        return;
      }

      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = "Enviando…";

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        form.reset();
        status.textContent =
          "Gracias. Hemos recibido tu mensaje y te responderemos en breve.";
      } catch (error) {
        status.classList.add("is-error");
        status.textContent =
          "No hemos podido enviar el mensaje. Escríbenos a info@pearandco.es o inténtalo de nuevo.";
      } finally {
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = "Enviar mensaje";
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. FALLBACK DE LOTTIE (si el CDN no carga, queda el orbe CSS)
     ------------------------------------------------------------------------ */
  window.addEventListener("load", () => {
    const player = document.querySelector("lottie-player");
    if (!player) return;

    if (!customElements.get("lottie-player")) {
      player.remove();
      return;
    }

    player.addEventListener("error", () => player.remove());

    // La animación es decorativa: se pausa si el usuario reduce el movimiento.
    player.addEventListener("ready", () => {
      if (reduceMotion.matches && typeof player.pause === "function") {
        player.pause();
      }
    });
  });
})();
