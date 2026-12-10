import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
const rtl = document.documentElement.dir === "rtl";
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ───────── clock + copy (always on) ───────── */
const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" });
const tick = () => $$("[data-clock]").forEach((el) => (el.textContent = fmt.format(new Date())));
tick(); setInterval(tick, 20_000);

$$<HTMLButtonElement>("[data-copy]").forEach((b) => {
  const original = b.textContent;
  b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy!); } catch { /* clipboard blocked: mailto link still works */ }
    b.textContent = b.dataset.labelCopied || "Copied";
    b.classList.add("is-done");
    setTimeout(() => { b.textContent = original; b.classList.remove("is-done"); }, 1800);
  });
});

if (reduce) {
  document.documentElement.classList.add("reduced");
  $(".preloader")?.remove();
} else {
  run();
}

function run() {
  /* ───────── smooth scroll ───────── */
  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href")!;
      const target = id.length > 1 ? $(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: 0, duration: 1.4 });
      (target as HTMLElement).focus?.({ preventScroll: true });
    }),
  );

  /* ───────── preloader → hero entrance ───────── */
  const pre = $(".preloader");
  const seen = sessionStorageGet("booted");
  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });

  const name = $("[data-split]#hero-name") ?? $(".hero__name");
  let heroTargets: Element[] = [];
  if (name) {
    const mode = name.getAttribute("data-split") === "words" ? "words" : "chars";
    // split words too, so a phone never breaks the name in the middle of a word
    const split = SplitText.create($$(".line__in", name), { type: mode === "chars" ? "words,chars" : "words", mask: mode });
    heroTargets = mode === "chars" ? split.chars : split.words;
    gsap.set(heroTargets, { yPercent: 115, rotate: rtl ? -6 : 6 });
  }
  gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 16 });
  gsap.set(".hero__net", { autoAlpha: 0, scale: 0.96 });
  gsap.set("[data-nav]", { autoAlpha: 0, y: -20 });

  if (pre && !seen) {
    const lines = $$("p", pre);
    const count = $("[data-count]", pre)!;
    const c = { v: 0 };
    gsap.set(lines, { autoAlpha: 0, x: -8 });
    intro
      .to(lines, { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.22, ease: "power2.out" }, 0)
      .to(c, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: () => (count.textContent = String(Math.round(c.v))) }, 0)
      .to(pre, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, 1.55)
      .add(() => pre.remove());
    sessionStorageSet("booted", "1");
  } else {
    pre?.remove();
  }

  intro
    .to(".hero__net", { autoAlpha: 1, scale: 1, duration: 1.6 }, pre && !seen ? 1.9 : 0.1)
    .to(heroTargets, { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.035 }, "<0.1")
    .to("[data-nav]", { autoAlpha: 1, y: 0, duration: 1 }, "<0.3")
    .to("[data-hero-fade]", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, "<0.1")
    .add(startRoles, "<0.4");

  /* ───────── role scramble ───────── */
  function startRoles() {
    const el = $("[data-roles]");
    if (!el) return;
    const roles: string[] = JSON.parse(el.dataset.roles || "[]");
    let i = 0;
    const next = () => {
      i = (i + 1) % roles.length;
      gsap.to(el, {
        duration: 1.1,
        scrambleText: { text: roles[i], chars: rtl ? "ابتثجحخدذرزسشصضطظعغفقكلمنهوي" : "01<>/{}#_=+", speed: 0.6 },
        onComplete: () => { gsap.delayedCall(2.4, next); },
      });
    };
    gsap.delayedCall(2.4, next);
  }

  /* ───────── nav hide/show + scrambling links ───────── */
  const nav = $("[data-nav]");
  let lastY = 0;
  lenis.on("scroll", ({ scroll }: { scroll: number }) => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", scroll > 40);
    nav.classList.toggle("is-hidden", scroll > lastY && scroll > 400);
    lastY = scroll;
  });
  $$("[data-scramble]").forEach((a) => {
    const text = a.textContent || "";
    const scramble = () => gsap.to(a, { duration: 0.5, scrambleText: { text, chars: "upperCase", speed: 1 } });
    a.addEventListener("mouseenter", scramble);
    a.addEventListener("focus", scramble);
  });

  /* ───────── hero parallax out ───────── */
  gsap.to(".hero__inner", {
    yPercent: -18, autoAlpha: 0.2, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero__net", {
    yPercent: 12, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  /* ───────── marquee driven by scroll velocity ───────── */
  const loops = $$("[data-marquee]").map((row) => {
    const track = $(".marquee__track", row)!;
    const dir = Number(row.dataset.marquee);
    const tween = gsap.fromTo(track, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: 40, ease: "none", repeat: -1 });
    return tween;
  });
  let boost = 0;
  lenis.on("scroll", ({ velocity }: { velocity: number }) => { boost = Math.max(-6, Math.min(6, velocity * 0.12)); });
  gsap.ticker.add(() => {
    boost *= 0.92;
    loops.forEach((tw) => tw.timeScale(1 + Math.abs(boost)) && tw.reversed(boost < -0.3));
  });

  /* ───────── about: words light up while scrolling ───────── */
  $$("[data-words]").forEach((p) => {
    const split = SplitText.create(p, { type: "words" });
    gsap.fromTo(split.words, { opacity: 0.14 }, {
      opacity: 1, stagger: 0.08, ease: "none",
      scrollTrigger: { trigger: p, start: "top 80%", end: "bottom 45%", scrub: true },
    });
  });

  /* ───────── counters ───────── */
  $$("[data-counter]").forEach((el) => {
    const end = Number(el.dataset.counter);
    const from = end > 1000 ? end - 30 : 0;
    const o = { v: from };
    el.textContent = String(from);
    ScrollTrigger.create({
      trigger: el, start: "top 88%", once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 1.8, ease: "expo.out", onUpdate: () => (el.textContent = String(Math.round(o.v))) }),
    });
  });

  /* ───────── generic reveals ───────── */
  $$("[data-reveal]").forEach((el) => {
    // opacity, not autoAlpha: visibility:hidden would drop unrevealed links/inputs from the tab order
    gsap.from(el, {
      y: 40, opacity: 0, duration: 1.1, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });
  $$(".contact__title[data-split]").forEach((h) => {
    const split = SplitText.create(h, { type: "words", mask: "words" });
    gsap.from(split.words, {
      yPercent: 110, duration: 1.2, stagger: 0.06, ease: "expo.out",
      scrollTrigger: { trigger: h, start: "top 85%", once: true },
    });
  });

  /* ───────── work: pinned horizontal reel on wide screens ───────── */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1000px)", () => {
    const pin = $("[data-work-pin]")!;
    const track = $("[data-work-track]")!;
    const bar = $("[data-work-progress]");
    const counter = $("[data-work-index]");
    const total = $$(".project", track).length;
    const distance = () => track.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(track).paddingInlineStart || "0");
    const tween = gsap.to(track, {
      x: () => (rtl ? distance() : -distance()),
      ease: "none",
      scrollTrigger: {
        trigger: pin, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true,
        onUpdate: (s) => {
          if (bar) gsap.set(bar, { scaleX: s.progress });
          if (counter) counter.textContent = String(Math.round(s.progress * (total - 1)) + 1).padStart(2, "0");
        },
      },
    });
    // the project in focus is full strength; the ones waiting off to the side sit back a little
    $$(".project", track).forEach((p) => {
      gsap.fromTo(p, { opacity: 0.35, scale: 0.94 }, {
        opacity: 1, scale: 1, ease: "none",
        scrollTrigger: { trigger: p, containerAnimation: tween, start: rtl ? "right 10%" : "left 90%", end: rtl ? "right 55%" : "left 45%", scrub: true, horizontal: true },
      });
    });
    // keyboard: tabbing to an off-screen project scrolls the page to the point where it's in view,
    // instead of letting the browser scroll the overflow:hidden pin sideways
    const projects = $$(".project", track);
    const onFocus = (e: FocusEvent) => {
      const p = (e.target as Element).closest(".project");
      pin.scrollLeft = 0;
      const st = tween.scrollTrigger;
      if (!p || !st) return;
      const k = projects.length > 1 ? projects.indexOf(p as HTMLElement) / (projects.length - 1) : 0;
      lenis.scrollTo(st.start + (st.end - st.start) * k, { immediate: true });
    };
    track.addEventListener("focusin", onFocus);
    return () => track.removeEventListener("focusin", onFocus);
  });
  mm.add("(max-width: 999px)", () => {
    $$(".project").forEach((p) =>
      gsap.from(p, { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: p, start: "top 88%", once: true } }),
    );
  });

  /* ───────── live visuals only animate when visible ───────── */
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting)), { threshold: 0.2 });
  $$(".viz").forEach((v) => io.observe(v));

  /* ───────── timeline wire draws on scroll ───────── */
  const fill = $("[data-timeline-fill]");
  if (fill) {
    gsap.fromTo(fill, { scaleY: 0 }, {
      scaleY: 1, ease: "none",
      scrollTrigger: { trigger: "[data-timeline]", start: "top 70%", end: "bottom 60%", scrub: true },
    });
    $$(".tl").forEach((li) =>
      ScrollTrigger.create({ trigger: li, start: "top 65%", onEnter: () => li.classList.add("is-on"), onLeaveBack: () => li.classList.remove("is-on") }),
    );
  }

  /* ───────── footer name rises ───────── */
  gsap.from(".footer__big", {
    yPercent: 60, autoAlpha: 0, ease: "expo.out", duration: 1.4,
    scrollTrigger: { trigger: ".footer", start: "top 95%", once: true },
  });

  /* ───────── pointer effects (mouse only) ───────── */
  if (finePointer) pointerFx();

  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

// cursor shows an icon, never a word, so it reads the same in both languages
const cursorIcons: Record<string, string> = {
  download: '<svg viewBox="0 0 24 24"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>',
  open: '<svg class="flip" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  write: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m3 7 9 6 9-6"/></svg>',
};

function pointerFx() {
  document.documentElement.classList.add("has-cursor");
  const dot = $(".cursor__dot")!, ring = $(".cursor__ring")!, label = $(".cursor__label")!;
  const dx = gsap.quickTo(dot, "x", { duration: 0.08 }), dy = gsap.quickTo(dot, "y", { duration: 0.08 });
  const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
  window.addEventListener("pointermove", (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });

  document.addEventListener("pointerover", (e) => {
    const t = e.target as HTMLElement;
    const labelled = t.closest<HTMLElement>("[data-cursor]");
    const link = t.closest("a, button, input");
    ring.classList.toggle("is-label", !!labelled);
    ring.classList.toggle("is-link", !!link && !labelled);
    label.innerHTML = cursorIcons[labelled?.dataset.cursor ?? ""] ?? "";
  });

  // magnetic elements
  $$("[data-magnetic]").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.3);
      y((e.clientY - (r.top + r.height / 2)) * 0.4);
    });
    el.addEventListener("pointerleave", () => { x(0); y(0); });
  });

  // spotlight panels
  $$(".spot").forEach((el) =>
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }),
  );
}

function sessionStorageGet(k: string) { try { return sessionStorage.getItem(k); } catch { return null; } }
function sessionStorageSet(k: string, v: string) { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } }
