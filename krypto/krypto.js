/* =========================================================
   Testo-Investo Krypto – Scroll-Engine
   Jede [data-scene] bekommt --p (0 → 1), solange sie angepinnt ist.
   Elemente mit data-at="0.4" erhalten .on, sobald --p ≥ 0.4.
   ========================================================= */
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection && navigator.connection.saveData;

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Navigation ---------- */
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------- Szenen ---------- */
  const scenes = [...document.querySelectorAll("[data-scene]")].map((el) => ({
    el,
    sticky: el.querySelector(".sticky"),
    steps: [...el.querySelectorAll("[data-at]")],
    track: el.hasAttribute("data-horizontal") ? el.querySelector(".track") : null,
    top: 0,
    len: 1,
    trackShift: 0,
    last: -1,
  }));
  const progressBar = document.getElementById("progressBar");
  const planKg = document.getElementById("planKg");
  const aboutNum = document.getElementById("aboutNum");
  const parallaxImgs = [...document.querySelectorAll(".card-media img")];

  // Ruhezustände, falls keine Animation gewünscht ist
  const REST = { hero: 0, concept: 0.92, safe: 1, about: 0.65, summit: 1 };

  if (reduceMotion) {
    root.classList.add("static");
    scenes.forEach((s) => {
      const key = Object.keys(REST).find((k) => s.el.classList.contains(k));
      const p = key ? REST[key] : 1;
      s.el.style.setProperty("--p", p);
      s.steps.forEach((x) => x.classList.add("on"));
    });
    if (aboutNum) aboutNum.textContent = "22";
    if (planKg) planKg.textContent = "100";
  }

  function measure() {
    const vh = window.innerHeight;
    scenes.forEach((s) => {
      if (s.track && !reduceMotion) {
        // Höhe des horizontalen Abschnitts = Strecke, die der Track wandern muss
        s.trackShift = Math.max(0, s.track.scrollWidth - window.innerWidth);
        s.el.style.height = `${s.trackShift + vh * 1.25}px`;
      }
      const r = s.el.getBoundingClientRect();
      s.top = r.top + window.scrollY;
      s.len = Math.max(1, s.el.offsetHeight - vh);
    });
  }

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let ticking = false;

  function update() {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;

    const docMax = Math.max(1, document.documentElement.scrollHeight - vh);
    progressBar.style.transform = `scaleX(${clamp(y / docMax)})`;
    nav.classList.toggle("scrolled", y > 40);

    if (reduceMotion) return;

    for (const s of scenes) {
      // Nur Szenen in (oder nahe) dem Sichtbereich rechnen
      if (y + vh < s.top - vh * 0.2 || y > s.top + s.len + vh * 1.2) continue;
      const p = clamp((y - s.top) / s.len);
      if (Math.abs(p - s.last) < 0.0005) continue;
      s.last = p;
      s.el.style.setProperty("--p", p.toFixed(4));
      for (const st of s.steps) st.classList.toggle("on", p >= parseFloat(st.dataset.at));
      if (s.track) {
        s.track.style.transform = `translate3d(${(-p * s.trackShift).toFixed(1)}px,0,0)`;
        if (planKg) planKg.textContent = Math.round(p * 100);
      }
      if (aboutNum && s.el.classList.contains("about")) {
        aboutNum.textContent = Math.round(clamp(p * 1.6) * 22);
      }
    }

    // Leichter Parallax in den Programm-Karten
    for (const img of parallaxImgs) {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const py = clamp((vh - r.top) / (vh + r.height));
      img.style.setProperty("--py", py.toFixed(3));
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  measure();
  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      measure();
      scenes.forEach((s) => (s.last = -1));
      update();
    }, 120);
  });
  window.addEventListener("load", () => {
    measure();
    update();
  });

  /* ---------- Einblenden beim Scrollen + Zähler ---------- */
  const countUp = (el) => {
    const target = parseInt(el.dataset.count, 10);
    if (reduceMotion) return;
    const t0 = performance.now();
    const dur = 1400;
    const step = (t) => {
      const k = clamp((t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = "0";
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        e.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(e.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Hero-Video: erst laden, wenn sinnvoll ---------- */
  const video = document.getElementById("heroVideo");
  if (video && !reduceMotion && !saveData) {
    const src = window.innerWidth > 900 ? video.dataset.srcLg : video.dataset.srcSm;
    video.addEventListener("playing", () => video.classList.add("ready"), { once: true });
    video.src = src;
    video.preload = "auto";
    // Video läuft einmal durch und bleibt am Ende auf dem Chart-Hoch stehen
    const play = () => {
      if (!video.ended) video.play().catch(() => {});
    };
    play();
    new IntersectionObserver(([e]) => (e.isIntersecting ? play() : video.pause()), { threshold: 0 }).observe(video);
  }

  /* ---------- Paket-Buttons füllen das Formular vor ---------- */
  const paketSelect = document.getElementById("paketSelect");
  document.querySelectorAll("[data-paket]").forEach((btn) =>
    btn.addEventListener("click", () => {
      paketSelect.value = btn.dataset.paket;
    })
  );

  /* ---------- Kontaktformular → E-Mail-Programm ---------- */
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((f) => {
      const bad = !f.value.trim();
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) return;
    const d = new FormData(form);
    const subject = `Erstgespräch Krypto-Coaching – ${d.get("paket")}`;
    const body = `Hallo Testo,\n\n${d.get("message")}\n\nPaket: ${d.get("paket")}\n\nViele Grüße\n${d.get("name")}`;
    window.location.href = `mailto:testo-investo@protonmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
