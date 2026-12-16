/* Sophia Coaching – Scroll-Animationen (Vanilla JS, keine Abhängigkeiten) */
(() => {
  // E-Mail-Adresse, an die das Kontaktformular eine vorbereitete Mail öffnet.
  const CONTACT_EMAIL = "hallo@sophia-coaching.de";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let vh = window.innerHeight;
  let vw = window.innerWidth;

  /* ---------- Navigation ---------- */
  const nav = $("#nav");
  const burger = $("#burger");
  const navLinks = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("open", !open);
    nav.classList.toggle("menu-open", !open);
  });
  $$("a", navLinks).forEach((a) =>
    a.addEventListener("click", () => {
      burger.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
      nav.classList.remove("menu-open");
    })
  );

  /* ---------- Reveal on view ---------- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );
  $$(".reveal, .clip-reveal, .step").forEach((el) => io.observe(el));

  /* ---------- Fill-Text: Wörter einzeln einfärben ---------- */
  const fill = $("#fillText");
  (function splitWords(node) {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else {
            const s = document.createElement("span");
            s.className = "w";
            s.textContent = part;
            frag.appendChild(s);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) splitWords(child);
    });
  })(fill);
  const words = $$(".w", fill);

  /* ---------- Blütenblätter für die Parallax-Szene ---------- */
  const petalsBox = $("#petals");
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const petals = [];
  for (let i = 0; i < 18; i++) {
    const img = new Image();
    img.src = `assets/images/petal-${i % 14}.webp`;
    img.alt = "";
    img.decoding = "async";
    const size = 28 + rnd() * 70;
    const p = {
      el: img,
      x: rnd() * 100,
      y: 40 + rnd() * 90,          // Startposition in vh
      speed: 0.6 + rnd() * 1.6,    // wie schnell es nach oben treibt
      sway: 10 + rnd() * 40,
      rot: (rnd() - 0.5) * 540,
      phase: rnd() * Math.PI * 2,
      depth: size / 98,
    };
    img.style.width = size + "px";
    img.style.left = p.x + "%";
    img.style.top = "0";
    img.style.opacity = String(0.55 + p.depth * 0.45);
    if (size < 45) img.style.filter = "blur(1.5px)";
    petalsBox.appendChild(img);
    petals.push(p);
  }

  /* ---------- Elemente ---------- */
  const progressBar = $("#progressBar");
  const heroMedia = $("#heroMedia");
  const heroContent = $("#heroContent");
  const heroVideo = $("#heroVideo");
  const manifest = $("#manifest");
  const sky = $(".layer-sky");
  const sun = $(".sun");
  const hills = $(".layer-hills");
  const sophia = $("#layerSophia");
  const grass = $(".layer-grass");
  const lines = $$(".manifest-line");
  const themen = $("#themen");
  const track = $("#themenTrack");
  const cards = $$(".card", track);
  const counter = $("#themenCount");
  const wegSteps = $("#wegSteps");
  const wegLine = $("#wegLine");
  const marquee = $("#marquee");
  const speedEls = $$("[data-speed]");

  // Zeitfenster (Fortschritt 0..1 innerhalb der Manifest-Szene) für jede Textzeile
  const lineTiming = [
    { in: 0.04, out: 0.46 },
    { in: 0.14, out: 0.46 },
    { in: 0.7, out: 2 },
  ];

  let trackDistance = 0;
  function layout() {
    vh = window.innerHeight;
    vw = window.innerWidth;
    trackDistance = Math.max(0, track.scrollWidth - vw);
    themen.style.height = trackDistance + vh + "px";
  }

  const sectionProgress = (el) => {
    const r = el.getBoundingClientRect();
    const total = r.height - vh;
    return total > 0 ? clamp(-r.top / total) : 0;
  };

  /* ---------- Haupt-Loop ---------- */
  let lastY = -1;
  let lastDir = 0;
  let t0 = performance.now();

  function frame(now) {
    const y = window.scrollY;
    const time = (now - t0) / 1000;

    // Fortschrittsbalken + Nav
    const docH = document.documentElement.scrollHeight - vh;
    progressBar.style.transform = `scaleX(${docH > 0 ? y / docH : 0})`;
    if (y !== lastY) {
      nav.classList.toggle("scrolled", y > vh * 0.6);
      const dir = y > lastY ? 1 : -1;
      if (dir !== lastDir && Math.abs(y - lastY) > 2) lastDir = dir;
      nav.classList.toggle("hidden", lastDir === 1 && y > vh * 1.2 && !navLinks.classList.contains("open"));
    }

    if (!reduced) {
      // Hero: Video schrumpft zur Karte, Text gleitet weg
      const hp = clamp(y / vh);
      if (hp < 1) {
        heroMedia.style.transform = `translateY(${hp * vh * 0.18}px) scale(${1 - hp * 0.1})`;
        heroMedia.style.borderRadius = `${hp * 48}px`;
        heroMedia.style.overflow = "hidden";
        heroContent.style.transform = `translateY(${-hp * 140}px)`;
        heroContent.style.opacity = String(1 - hp * 1.6);
      }

      // Manifest: mehrschichtige Parallax-Szene
      const mr = manifest.getBoundingClientRect();
      if (mr.top < vh && mr.bottom > 0) {
        const m = sectionProgress(manifest);
        sky.style.transform = `translate(-50%, ${m * 60}px) scale(${1 + m * 0.08})`;
        sun.style.transform = `translateY(${-m * 160}px) scale(${1 + m * 0.5})`;
        hills.style.transform = `translate(-50%, ${m * 70}px) scale(${1 + m * 0.18})`;
        grass.style.transform = `translate(-50%, ${m * 220}px) scale(${1 + m * 0.45})`;
        const rise = ease(clamp((m - 0.42) / 0.38));
        sophia.style.transform = `translate(-50%, ${lerp(62, 2, rise)}%) scale(${lerp(0.9, 1, rise)})`;
        sophia.style.opacity = String(clamp(rise * 1.6));

        lines.forEach((el, i) => {
          const tm = lineTiming[i];
          const a = ease(clamp((m - tm.in) / 0.12));
          const b = ease(clamp((m - tm.out) / 0.1));
          const o = a * (1 - b);
          el.style.opacity = String(o);
          el.style.transform = `translateY(${(1 - a) * 40 - b * 60}px)`;
          el.style.filter = `blur(${(1 - o) * 10}px)`;
        });

        petals.forEach((p) => {
          const py = (p.y - m * 140 * p.speed) * vh / 100;
          const px = Math.sin(time * 0.6 + p.phase + m * 6) * p.sway;
          p.el.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${p.rot * m + Math.sin(time + p.phase) * 12}deg)`;
        });
      }

      // Themen: horizontaler Scroll
      const tr = themen.getBoundingClientRect();
      if (tr.top < vh && tr.bottom > 0) {
        const tp = sectionProgress(themen);
        track.style.transform = `translate3d(${-tp * trackDistance}px,0,0)`;
        counter.textContent = String(Math.min(cards.length, Math.round(tp * (cards.length - 1)) + 1)).padStart(2, "0");
        cards.forEach((c) => {
          const img = $(".card-img img", c);
          if (!img) return;
          const r = c.getBoundingClientRect();
          const off = (r.left + r.width / 2 - vw / 2) / vw;
          img.style.transform = `translate3d(${off * -40}px, ${-8 + off * 6}%, 0) scale(1.08)`;
        });
      }

      // Fill-Text
      const fr = fill.getBoundingClientRect();
      if (fr.top < vh && fr.bottom > 0) {
        const fp = clamp((vh * 0.85 - fr.top) / (fr.height + vh * 0.25));
        const n = Math.round(fp * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      }

      // Weg-Linie
      const wr = wegSteps.getBoundingClientRect();
      wegLine.style.transform = `scaleX(${clamp((vh * 0.8 - wr.top) / (wr.height + vh * 0.2))})`;

      // Marquee
      const half = marquee.scrollWidth / 2;
      if (half) marquee.style.transform = `translate3d(${-((y * 0.5 + time * 30) % half)}px,0,0)`;

      // Generische Parallax-Elemente
      speedEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const c = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${c * parseFloat(el.dataset.speed)}px, 0)`;
      });

      // Hero-Video nur abspielen, wenn sichtbar
      if (heroVideo) {
        if (y > vh && !heroVideo.paused) heroVideo.pause();
        else if (y <= vh && heroVideo.paused && heroVideo.readyState > 2) heroVideo.play().catch(() => {});
      }
    } else {
      words.forEach((w) => w.classList.add("on"));
      lines.forEach((el) => (el.style.opacity = "1"));
      sophia.style.transform = "translate(-50%, 2%)";
    }

    lastY = y;
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", layout);
  window.addEventListener("load", layout);
  layout();
  requestAnimationFrame(frame);

  /* ---------- Kontaktformular (öffnet vorbereitete Mail) ---------- */
  const form = $("#contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `Anfrage Erstgespräch – ${d.get("thema")}`;
    const body = `Hallo Sophia,\n\n${d.get("nachricht") || ""}\n\nViele Grüße\n${d.get("name")}\n${d.get("email")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $("#formNote").textContent = "Danke! Dein E-Mail-Programm öffnet sich mit deiner Anfrage.";
  });
})();
