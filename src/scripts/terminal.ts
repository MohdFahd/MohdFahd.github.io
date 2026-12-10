// Interactive terminal: visitors type commands to explore the profile.
// Commands are typed in Latin letters in both languages; every reply follows the page language.

type Data = {
  lang: "en" | "ar";
  name: string;
  email: string;
  links: Record<string, string>;
  documents: { cv: string; letter: string };
  projects: { ref: string; name: string; year: string; stack: string[]; url?: string }[];
  experience: { period: string; role: string; org: string }[];
  stack: string[];
};

const strings = {
  en: {
    help: [
      ["whoami", "who is this"],
      ["projects", "things I built"],
      ["experience", "where I've worked"],
      ["stack", "tools I use"],
      ["contact", "how to reach me"],
      ["cv", "download my cv"],
      ["open <n>", "open project n"],
      ["hire", "the important one"],
      ["clear", "clear the screen"],
    ],
    whoami: (n: string) => `<b>${n}</b>, software engineer in sana'a, yemen.<br><span class="t-dim">i connect systems that were never built to talk to each other. currently at fastn.ai.</span>`,
    tip: "tip: open 3",
    noProject: (a: string) => `open: no project ${a}. try <span class="t-cmd">projects</span>`,
    private: (n: string) => `${n} is private for now. ask me for a demo.`,
    opening: "opening",
    contact: ["email", "github", "linkedin", "telegram"],
    hire: "great decision.<br>opening your mail client →",
    sudo: "nice try. you're already root here. permission granted: email me.",
    exit: 'there is no escape. type <span class="t-cmd">contact</span> instead.',
    notFound: (c: string) => `command not found: ${c}. type <span class="t-cmd">help</span>`,
    welcome: "welcome. this terminal is real, so type a command.",
    subject: "Found you through your site",
    cv: "downloading Mohammed-Al-Sulami-CV.pdf …",
  },
  ar: {
    help: [
      ["whoami", "من أنا"],
      ["projects", "ما بنيته"],
      ["experience", "أين عملت"],
      ["stack", "الأدوات التي أستخدمها"],
      ["contact", "طرق التواصل"],
      ["cv", "نزّل سيرتي الذاتية"],
      ["open <n>", "افتح المشروع رقم n"],
      ["hire", "الأمر المهم"],
      ["clear", "امسح الشاشة"],
    ],
    whoami: (n: string) => `<b>${n}</b>، مهندس برمجيات من صنعاء، اليمن.<br><span class="t-dim">أربط أنظمة لم تُبنَ لتتفاهم فيما بينها. أعمل حالياً في fastn.ai.</span>`,
    tip: "جرّب: open 3",
    noProject: (a: string) => `لا يوجد مشروع بالرقم ${a}. جرّب <span class="t-cmd">projects</span>`,
    private: (n: string) => `${n} خاص حالياً. اطلب مني عرضاً تجريبياً.`,
    opening: "جارٍ فتح",
    contact: ["البريد", "GitHub", "LinkedIn", "Telegram"],
    hire: "قرار موفّق.<br>جارٍ فتح بريدك ←",
    sudo: "محاولة لطيفة. صلاحياتك هنا كاملة، ومنها مراسلتي.",
    exit: 'لا مفرّ. اكتب <span class="t-cmd">contact</span> وراسلني.',
    notFound: (c: string) => `أمر غير معروف: ${c}. اكتب <span class="t-cmd">help</span>`,
    welcome: "أهلاً. هذه طرفية حقيقية، اكتب أمراً.",
    subject: "وصلت إليك من موقعك",
    cv: "جارٍ تنزيل السيرة الذاتية …",
  },
};

const root = document.querySelector<HTMLElement>("[data-terminal]");
if (root) init(root);

function init(root: HTMLElement) {
  const out = root.querySelector<HTMLElement>("[data-term-out]")!;
  const form = root.querySelector<HTMLFormElement>("[data-term-form]")!;
  const input = root.querySelector<HTMLInputElement>("[data-term-input]")!;
  const data: Data = JSON.parse(root.querySelector("[data-term-data]")!.textContent || "{}");
  const L = strings[data.lang] ?? strings.en;
  const replyDir = data.lang === "ar" ? "rtl" : "ltr";
  const history: string[] = [];
  let hIdx = 0;

  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const link = (href: string, text = href) => `<a href="${esc(href)}" target="_blank" rel="noopener" dir="ltr">${esc(text)}</a>`;

  // replies follow the page direction; the echoed command line stays left-to-right
  function print(html: string, cls = "", dir = replyDir) {
    const p = document.createElement("div");
    p.className = `term__ln ${cls}`;
    p.dir = dir;
    p.innerHTML = html;
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
  }

  const mailto = `mailto:${data.email}?subject=${encodeURIComponent(L.subject)}`;

  const cmds: Record<string, (args: string[]) => void> = {
    help() {
      print(L.help.map(([c, d]) => `<span class="t-row"><span class="t-cmd" dir="ltr">${esc(c)}</span><span class="t-dim">${d}</span></span>`).join(""));
    },
    whoami() { print(L.whoami(esc(data.name))); },
    projects() {
      print(
        data.projects
          .map((p, i) => `<span class="t-acc">${String(i + 1).padStart(2, "0")}</span>&nbsp;&nbsp;${esc(p.name)} <span class="t-dim">· <span dir="ltr">${esc(p.year)}</span> · <span dir="ltr">${esc(p.stack.join(", "))}</span></span>`)
          .join("<br>") + `<br><span class="t-dim">${L.tip}</span>`,
      );
    },
    open(args) {
      const n = parseInt(args[0], 10);
      const p = data.projects[n - 1];
      if (!p) return print(L.noProject(esc(args[0] || "")), "t-err");
      if (!p.url) return print(L.private(esc(p.name)), "t-dim");
      print(`${L.opening} ${link(p.url)} …`);
      window.open(p.url, "_blank", "noopener");
    },
    experience() {
      print(data.experience.map((e) => `<span class="t-acc" dir="ltr">${esc(e.period)}</span>&nbsp;&nbsp;${esc(e.role)} <span class="t-dim">@ ${esc(e.org)}</span>`).join("<br>"));
    },
    stack() { print(data.stack.map((s) => `<span class="t-chip">${esc(s)}</span>`).join(" "), "", "ltr"); },
    contact() {
      const [e, g, li, tg] = L.contact;
      print(`${e}: ${link("mailto:" + data.email, data.email)}<br>${g}: ${link(data.links.github)}<br>${li}: ${link(data.links.linkedin)}<br>${tg}: ${link(data.links.telegram)}`);
    },
    hire() {
      print(`<span class="ok">✓</span> ${L.hire} ${link(mailto, data.email)}`);
      setTimeout(() => (location.href = mailto), 700);
    },
    cv() {
      print(`${L.cv} ${link(data.documents.cv)}`);
      const a = document.createElement("a");
      a.href = data.documents.cv; a.download = ""; a.click();
    },
    sudo() { print(L.sudo, "t-dim"); },
    ls() { cmds.projects([]); },
    clear() { out.innerHTML = ""; },
    exit() { print(L.exit, "t-dim"); },
  };

  function run(raw: string) {
    const line = raw.trim();
    print(`<span class="ok">guest</span>@mohd <span class="t-acc">~</span> $ ${esc(line)}`, "t-echo", "ltr");
    if (!line) return;
    history.push(line); hIdx = history.length;
    const [cmd, ...args] = line.split(/\s+/);
    const fn = cmds[cmd.toLowerCase()];
    if (fn) fn(args);
    else print(L.notFound(esc(cmd)), "t-err");
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") { e.preventDefault(); hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx] ?? ""; }
    if (e.key === "ArrowDown") { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] ?? ""; }
    // Tab completes a partly typed command; otherwise it moves focus on, so keyboard users never get stuck here
    if (e.key === "Tab" && !e.shiftKey && input.value) {
      const m = Object.keys(cmds).find((k) => k.startsWith(input.value.toLowerCase()) && k !== input.value);
      if (m) { e.preventDefault(); input.value = m; }
    }
  });
  root.addEventListener("click", (e) => { if (!(e.target as HTMLElement).closest("a")) input.focus({ preventScroll: true }); });

  // greet when first visible, and demo one command unless the visitor is already typing
  let greeted = false;
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting || greeted) return;
    greeted = true; io.disconnect();
    print(L.welcome, "t-dim");
    const demo = "help";
    let i = 0;
    const type = () => {
      if (document.activeElement === input) return;
      if (i <= demo.length) { input.value = demo.slice(0, i++); setTimeout(type, 90); }
      else setTimeout(() => { run(demo); input.value = ""; }, 300);
    };
    setTimeout(type, 500);
  }, { threshold: 0.5 }).observe(root);
}
