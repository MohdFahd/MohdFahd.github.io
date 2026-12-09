// Interactive terminal: visitors type commands to explore the profile.

type Data = {
  lang: string;
  name: string;
  email: string;
  links: Record<string, string>;
  projects: { ref: string; name: string; year: string; stack: string[]; url?: string }[];
  experience: { period: string; role: string; org: string }[];
  stack: string[];
};

const root = document.querySelector<HTMLElement>("[data-terminal]");
if (root) init(root);

function init(root: HTMLElement) {
  const out = root.querySelector<HTMLElement>("[data-term-out]")!;
  const form = root.querySelector<HTMLFormElement>("[data-term-form]")!;
  const input = root.querySelector<HTMLInputElement>("[data-term-input]")!;
  const data: Data = JSON.parse(root.querySelector("[data-term-data]")!.textContent || "{}");
  const history: string[] = [];
  let hIdx = 0;

  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const link = (href: string, text = href) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>`;

  function print(html: string, cls = "") {
    const p = document.createElement("div");
    p.className = `term__ln ${cls}`;
    p.innerHTML = html;
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
  }

  const cmds: Record<string, (args: string[]) => void> = {
    help() {
      print(
        [
          ["whoami", "who is this"],
          ["projects", "things I built"],
          ["experience", "where I've worked"],
          ["stack", "tools I use"],
          ["contact", "how to reach me"],
          ["open <n>", "open project n"],
          ["hire", "the important one"],
          ["clear", "clear the screen"],
        ]
          .map(([c, d]) => `<span class="t-cmd">${esc(c.padEnd(14, " ")).replace(/ /g, "&nbsp;")}</span><span class="t-dim">${d}</span>`)
          .join("<br>"),
      );
    },
    whoami() {
      print(`<b>${esc(data.name)}</b> — software engineer, Sana'a, Yemen.<br><span class="t-dim">I connect systems that were never built to talk to each other. Currently at fastn.ai.</span>`);
    },
    projects() {
      print(
        data.projects
          .map((p, i) => `<span class="t-acc">${String(i + 1).padStart(2, "0")}</span>&nbsp;&nbsp;${esc(p.name)} <span class="t-dim">· ${esc(p.year)} · ${esc(p.stack.join(", "))}</span>`)
          .join("<br>") + `<br><span class="t-dim">tip: open 3</span>`,
      );
    },
    open(args) {
      const n = parseInt(args[0], 10);
      const p = data.projects[n - 1];
      if (!p) return print(`open: no project ${esc(args[0] || "")}. try <span class="t-cmd">projects</span>`, "t-err");
      if (!p.url) return print(`${esc(p.name)} is private for now — ask me for a demo.`, "t-dim");
      print(`opening ${link(p.url)} …`);
      window.open(p.url, "_blank", "noopener");
    },
    experience() {
      print(data.experience.map((e) => `<span class="t-acc">${esc(e.period.padEnd(19, " ")).replace(/ /g, "&nbsp;")}</span>${esc(e.role)} <span class="t-dim">@ ${esc(e.org)}</span>`).join("<br>"));
    },
    stack() {
      print(data.stack.map((s) => `<span class="t-chip">${esc(s)}</span>`).join(" "));
    },
    contact() {
      print(`email&nbsp;&nbsp;&nbsp;&nbsp;${link("mailto:" + data.email, data.email)}<br>github&nbsp;&nbsp;&nbsp;${link(data.links.github)}<br>linkedin&nbsp;${link(data.links.linkedin)}<br>telegram&nbsp;${link(data.links.telegram)}`);
    },
    hire() {
      print(`<span class="ok">✓</span> great decision.<br>opening your mail client → ${link("mailto:" + data.email + "?subject=Let's%20work%20together", data.email)}`);
      setTimeout(() => (location.href = `mailto:${data.email}?subject=Let's%20work%20together`), 700);
    },
    sudo() {
      print("nice try. you're already root here — permission granted to email me.", "t-dim");
    },
    ls() { cmds.projects([]); },
    clear() { out.innerHTML = ""; },
    exit() { print("there is no escape. type <span class=\"t-cmd\">contact</span> instead.", "t-dim"); },
  };

  function run(raw: string) {
    const line = raw.trim();
    print(`<span class="ok">guest</span>@mohd <span class="t-acc">~</span> $ ${esc(line)}`, "t-echo");
    if (!line) return;
    history.push(line); hIdx = history.length;
    const [cmd, ...args] = line.split(/\s+/);
    const fn = cmds[cmd.toLowerCase()];
    if (fn) fn(args);
    else print(`command not found: ${esc(cmd)}. type <span class="t-cmd">help</span>`, "t-err");
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") { e.preventDefault(); hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx] ?? ""; }
    if (e.key === "ArrowDown") { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] ?? ""; }
    // Tab completes a partial command; otherwise it must move focus on (no keyboard trap).
    if (e.key === "Tab" && !e.shiftKey && input.value) {
      const m = Object.keys(cmds).find((k) => k.startsWith(input.value.toLowerCase()) && k !== input.value);
      if (m) { e.preventDefault(); input.value = m; }
    }
  });
  root.addEventListener("click", (e) => { if (!(e.target as HTMLElement).closest("a")) input.focus({ preventScroll: true }); });

  // greet when first visible
  let greeted = false;
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting || greeted) return;
    if (document.activeElement === input) { greeted = true; io.disconnect(); return; } // don't type over the visitor
    greeted = true; io.disconnect();
    print(`Welcome. This terminal is real — type a command.`, "t-dim");
    const demo = "help";
    let i = 0;
    const type = () => {
      if (i <= demo.length) { input.value = demo.slice(0, i++); setTimeout(type, 90); }
      else setTimeout(() => { run(demo); input.value = ""; }, 300);
    };
    setTimeout(type, 500);
  }, { threshold: 0.5 }).observe(root);
}
