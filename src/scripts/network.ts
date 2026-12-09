// Hero "integration engine": services orbit a core, packets of data flow along the wires,
// nodes lean toward the cursor. Pauses off-screen; draws one still frame under reduced motion.

const canvas = document.querySelector<HTMLCanvasElement>("[data-network]");
if (canvas) init(canvas);

type Node = { label: string; ring: number; a: number; speed: number; x: number; y: number; w: number };
type Packet = { edge: number; t: number; v: number; out: boolean };

function init(cv: HTMLCanvasElement) {
  const ctx = cv.getContext("2d")!;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rtl = document.documentElement.dir === "rtl";
  const css = getComputedStyle(document.documentElement);
  const ACC = css.getPropertyValue("--accent").trim() || "#ff5a1f";
  const FG = "237,234,227";

  const labels = [
    "REST", "GraphQL", "Webhooks", "Postgres", "Telegram", "OpenAI", "Slack",
    "HubSpot", "Stripe", "MCP", "OAuth2", "Gemini", "Kafka", "S3",
  ];

  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 0;
  let nodes: Node[] = [];
  const packets: Packet[] = [];
  const mouse = { x: -9999, y: -9999, on: false };
  let running = false, raf = 0, last = 0, time = 0;

  function layout() {
    const r = cv.getBoundingClientRect();
    W = r.width; H = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = W > 900;
    cx = wide ? (rtl ? W * 0.3 : W * 0.7) : W * 0.5;
    cy = wide ? H * 0.46 : H * 0.3;
    R = Math.min(wide ? W * 0.26 : W * 0.34, H * (wide ? 0.38 : 0.26));
    ctx.font = "500 11px 'Geist Mono Variable', ui-monospace, monospace";
    nodes = labels.slice(0, wide ? labels.length : 9).map((label, i, arr) => ({
      label,
      ring: i % 2 ? 1 : 0.62,
      a: (i / arr.length) * Math.PI * 2 + (i % 2) * 0.3,
      speed: (i % 2 ? 0.035 : -0.05) * (0.8 + (i % 3) * 0.15),
      x: 0, y: 0,
      w: ctx.measureText(label).width + 18,
    }));
  }

  function place(n: Node) {
    const ex = R * n.ring * 1.25, ey = R * n.ring * 0.8;
    let x = cx + Math.cos(n.a) * ex;
    let y = cy + Math.sin(n.a) * ey;
    if (mouse.on) {
      const dx = mouse.x - x, dy = mouse.y - y, d = Math.hypot(dx, dy);
      if (d < 200) { const k = (1 - d / 200) * 18; x += (dx / d) * k; y += (dy / d) * k; }
    }
    n.x = x; n.y = y;
  }

  // quadratic curve from node to core
  function ctrl(n: Node) {
    const mx = (n.x + cx) / 2, my = (n.y + cy) / 2;
    const dx = cx - n.x, dy = cy - n.y;
    return { x: mx - dy * 0.18, y: my + dx * 0.18 };
  }
  function at(n: Node, t: number) {
    const c = ctrl(n), u = 1 - t;
    return { x: u * u * n.x + 2 * u * t * c.x + t * t * cx, y: u * u * n.y + 2 * u * t * c.y + t * t * cy };
  }

  function spawn() {
    if (packets.length > nodes.length * 2) return;
    packets.push({ edge: (Math.random() * nodes.length) | 0, t: 0, v: 0.25 + Math.random() * 0.35, out: Math.random() < 0.5 });
  }

  function near(n: Node) {
    return mouse.on && Math.hypot(mouse.x - n.x, mouse.y - n.y) < 140;
  }

  function draw(dt: number) {
    time += dt;
    ctx.clearRect(0, 0, W, H);

    // faint orbit ellipses
    ctx.lineWidth = 1;
    for (const ring of [0.62, 1]) {
      ctx.strokeStyle = `rgba(${FG},0.06)`;
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * ring * 1.25, R * ring * 0.8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    for (const n of nodes) { n.a += n.speed * dt; place(n); }

    // wires
    for (const n of nodes) {
      const c = ctrl(n), hot = near(n);
      ctx.strokeStyle = hot ? ACC : `rgba(${FG},0.12)`;
      ctx.lineWidth = hot ? 1.4 : 1;
      ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.quadraticCurveTo(c.x, c.y, cx, cy); ctx.stroke();
    }

    // packets with trails
    if (Math.random() < dt * 6) spawn();
    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      const n = nodes[p.edge];
      if (!n) { packets.splice(i, 1); continue; }
      p.t += p.v * dt * (near(n) ? 2.2 : 1);
      if (p.t >= 1) { packets.splice(i, 1); continue; }
      for (let k = 0; k < 6; k++) {
        const tt = Math.max(0, p.t - k * 0.018);
        const q = at(n, p.out ? 1 - tt : tt);
        ctx.fillStyle = k === 0 ? ACC : `rgba(255,90,31,${0.5 - k * 0.08})`;
        ctx.beginPath(); ctx.arc(q.x, q.y, k === 0 ? 2.4 : 1.6, 0, Math.PI * 2); ctx.fill();
      }
    }

    // nodes
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    for (const n of nodes) {
      const hot = near(n), h = 24;
      ctx.fillStyle = hot ? "rgba(255,90,31,0.14)" : "rgba(18,18,20,0.92)";
      ctx.strokeStyle = hot ? ACC : `rgba(${FG},0.18)`;
      ctx.beginPath(); ctx.roundRect(n.x - n.w / 2, n.y - h / 2, n.w, h, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hot ? "#fff" : `rgba(${FG},0.72)`;
      ctx.fillText(n.label, n.x, n.y + 0.5);
    }

    // core
    const pulse = (Math.sin(time * 2) + 1) / 2;
    ctx.strokeStyle = `rgba(255,90,31,${0.15 + pulse * 0.2})`;
    ctx.beginPath(); ctx.arc(cx, cy, 34 + pulse * 6, 0, Math.PI * 2); ctx.stroke();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(time * 0.4);
    ctx.strokeStyle = `rgba(${FG},0.35)`; ctx.setLineDash([4, 7]);
    ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.restore(); ctx.setLineDash([]);
    ctx.fillStyle = ACC;
    ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(${FG},0.55)`;
    ctx.fillText("moh'd.core", cx, cy + 52);
  }

  function loop(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    draw(dt);
    if (running) raf = requestAnimationFrame(loop);
  }
  function start() { if (running || reduce) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  layout();
  draw(0);
  new ResizeObserver(() => { layout(); if (!running) draw(0); }).observe(cv);
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(cv);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  const hero = cv.parentElement!;
  hero.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true;
  });
  hero.addEventListener("pointerleave", () => { mouse.on = false; });
}
