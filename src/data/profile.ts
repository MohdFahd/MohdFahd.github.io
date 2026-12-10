// Single source of truth for everything the site says about Moh'd.
// Sources: old resume site (github.com/MohdFahd/MyResume), GitHub profile + repos.
// Anything marked TODO needs Moh'd's confirmation before launch — never invent facts.

export type Lang = "en" | "ar";
type T = { en: string; ar: string };

export const person = {
  name: { en: "Moh'd Fahd Al-Sulami", ar: "محمد فهد السلمي" } as T,
  role: { en: "Software engineer", ar: "مهندس برمجيات" } as T,
  location: { en: "Sana'a, Yemen", ar: "صنعاء، اليمن" } as T,
  // TODO: confirm — draft thesis line, rewrite in your own words.
  statement: {
    en: "I connect systems that were never built to talk to each other.",
    ar: "أربط أنظمة لم تُصمَّم أصلاً لتتحدث مع بعضها.",
  } as T,
  // TODO: confirm — written from your fastn work and side projects.
  intro: {
    en: "Software engineer at fastn.ai, where I work on the integration platform: workflows, event triggers, connections and the alerts that tell us when one of them breaks. I started there in QA, writing Karate and Playwright suites, and moved into building the platform itself. Outside work I build tools in English and Arabic — a customer-support bot for stores, a PDF toolkit that keeps files on your device, a bookkeeping app.",
    ar: "مهندس برمجيات في fastn.ai، أعمل على منصة التكامل: سير العمل، ومحفّزات الأحداث، والاتصالات، والتنبيهات التي تخبرنا متى يتعطل أحدها. بدأت هناك في ضمان الجودة أكتب اختبارات Karate وPlaywright، ثم انتقلت إلى بناء المنصة نفسها. خارج العمل أبني أدوات بالعربية والإنجليزية: بوت خدمة عملاء للمتاجر، وأدوات PDF تُبقي ملفاتك على جهازك، وتطبيق دفتر حسابات.",
  } as T,
  email: "mohammed.f.alsulami@gmail.com",
  links: {
    github: "https://github.com/MohdFahd",
    linkedin: "https://www.linkedin.com/in/mohd-fahd",
    telegram: "https://t.me/md524",
  },
};

export type Component = {
  ref: string; // reference designator, as on a schematic
  name: T;
  summary: T;
  stack: string[];
  year: string;
  kind: "work" | "product" | "tool" | "early";
  url?: string;
  visual?: "workflow" | "chat" | "pdf" | "tryon" | "code" | "ledger";
};

export const components: Component[] = [
  {
    ref: "U1",
    name: { en: "fastn integration platform", ar: "منصة التكامل في fastn" },
    summary: {
      en: "Embedded integration infrastructure for SaaS. I work on workflows, event-trigger subscriptions, customer connections, migration tooling and production alerting.",
      ar: "بنية تكامل مدمجة لمنتجات SaaS. أعمل على سير العمل، واشتراكات محفّزات الأحداث، واتصالات العملاء، وأدوات الترحيل، وتنبيهات الإنتاج.",
    },
    stack: ["TypeScript", "React", "GraphQL", "Node.js"],
    year: "2024–",
    kind: "work",
    visual: "workflow",
    url: "https://fastn.ai",
  },
  {
    ref: "U2",
    name: { en: "Customer Support AI", ar: "خدمة العملاء بالذكاء الاصطناعي" },
    summary: {
      en: "Multi-tenant support bot for online stores: customers message a Telegram bot, replies are generated with tool calls that read the store's own data. Arabic right-to-left dashboard for store owners.",
      ar: "بوت دعم متعدد المستأجرين للمتاجر: يراسل العميل بوت Telegram، ويُولَّد الرد باستدعاء أدوات تقرأ بيانات المتجر نفسه. لوحة تحكم عربية من اليمين لليسار لأصحاب المتاجر.",
    },
    stack: ["NestJS", "Next.js", "PostgreSQL", "MCP", "OpenAI"],
    year: "2026",
    kind: "product",
    visual: "chat",
  },
  {
    ref: "U3",
    name: { en: "PDF Tools", ar: "أدوات PDF" },
    summary: {
      en: "Twelve PDF tools — merge, split, compress, convert, watermark, protect. Ten of them run entirely in the browser, so files never leave the device.",
      ar: "اثنتا عشرة أداة PDF: دمج، تقسيم، ضغط، تحويل، علامة مائية، حماية. عشر منها تعمل داخل المتصفح بالكامل، فلا تغادر الملفات جهازك.",
    },
    stack: ["Next.js 14", "TypeScript", "pdf-lib"],
    year: "2026",
    kind: "tool",
    visual: "pdf",
  },
  {
    ref: "U4",
    name: { en: "Segel", ar: "سجل" },
    // TODO: confirm — only "financial ledger" is known; add what it does and who uses it.
    summary: {
      en: "A bookkeeping ledger, designed Arabic-first.",
      ar: "دفتر حسابات مالي، مصمَّم بالعربية أولاً.",
    },
    stack: ["TypeScript"],
    year: "2026",
    kind: "product",
    visual: "ledger",
  },
  {
    ref: "U5",
    name: { en: "Virtual Try-On", ar: "التجربة الافتراضية للملابس" },
    summary: {
      en: "Upload a photo of yourself and a piece of clothing; the app renders you wearing it with Gemini image generation.",
      ar: "ارفع صورتك وصورة قطعة ملابس، فيعرضك التطبيق وأنت ترتديها باستخدام توليد الصور من Gemini.",
    },
    stack: ["React", "Express", "Gemini"],
    year: "2026",
    kind: "product",
    visual: "tryon",
  },
  {
    ref: "U6",
    name: { en: "cURL → Karate converter", ar: "محوّل cURL إلى Karate" },
    summary: {
      en: "Paste a cURL command, get a Karate API test. Built during my QA days to stop writing the same feature files by hand.",
      ar: "الصق أمر cURL واحصل على اختبار Karate جاهز. بنيته أيام عملي في ضمان الجودة لأتوقف عن كتابة الملفات نفسها يدوياً.",
    },
    stack: ["TypeScript", "React", "Karate"],
    year: "2024",
    kind: "tool",
    visual: "code",
    url: "https://github.com/MohdFahd/cURL2KarateConvertor",
  },
  {
    ref: "U7",
    name: { en: "Temmam Forms", ar: "نماذج تمام" },
    summary: {
      en: "A form builder in the spirit of Google Forms: create forms, share them, collect responses.",
      ar: "منشئ نماذج على طريقة Google Forms: أنشئ النموذج وشاركه واجمع الردود.",
    },
    stack: ["Vue", "Node.js"],
    year: "2024",
    kind: "early",
    url: "https://github.com/MohdFahd/Temmam-Forms",
  },
  {
    ref: "U8",
    name: { en: "Anon Shop", ar: "متجر Anon" },
    summary: {
      en: "E-commerce store with categories, products, cart and deliveries.",
      ar: "متجر إلكتروني بالتصنيفات والمنتجات وسلة الشراء والتوصيل.",
    },
    stack: ["Laravel", "Vue", "MySQL"],
    year: "2024",
    kind: "early",
    url: "https://github.com/MohdFahd/Anon-Shop-php",
  },
];

components.push(
  {
    ref: "U9",
    name: { en: "iPhone 15 Pro in 3D", ar: "آيفون 15 برو ثلاثي الأبعاد" },
    summary: { en: "Product page clone with a rotating 3D model.", ar: "نسخة من صفحة المنتج مع نموذج ثلاثي الأبعاد يدور." },
    stack: ["React", "Three.js", "GSAP"],
    year: "2024",
    kind: "early",
    url: "https://iphone15pr-clone.netlify.app/",
  },
  {
    ref: "U10",
    name: { en: "Yemen Living", ar: "Yemen Living" },
    summary: { en: "Landing page for the YemenLiving mobile app.", ar: "صفحة تعريفية لتطبيق YemenLiving." },
    stack: ["Vue"],
    year: "2024",
    kind: "early",
    url: "https://yemen-living.netlify.app/",
  },
);

export const stats = [
  { value: 2024, suffix: "", label: { en: "joined fastn.ai", ar: "انضممت إلى fastn.ai" } },
  { value: 50, suffix: "+", label: { en: "public repositories", ar: "مستودعاً عاماً" } },
  { value: 12, suffix: "", label: { en: "PDF tools, 10 in-browser", ar: "أداة PDF، 10 داخل المتصفح" } },
  { value: 2, suffix: "", label: { en: "languages I ship in", ar: "لغتان أبني بهما" } },
];

export const stack = [
  "TypeScript", "React", "Next.js", "Node.js", "NestJS", "GraphQL", "PostgreSQL", "MongoDB",
  "Vue", "Nuxt", "Laravel", "Playwright", "Karate", "Docker", "Tailwind", "MCP",
];

export type Revision = {
  rev: string;
  period: string;
  role: T;
  org: string;
  url?: string;
  notes: T;
};

// Newest first, like a revision table.
export const revisions: Revision[] = [
  {
    rev: "D",
    period: "2024.08 –",
    // TODO: confirm current title.
    role: { en: "Software engineer", ar: "مهندس برمجيات" },
    org: "fastn.ai",
    url: "https://fastn.ai/",
    notes: {
      en: "Started in QA: API automation with Karate, UI automation with Playwright. Moved to platform development — React and GraphQL first, then workflows, triggers, connections and alerting.",
      ar: "بدأت في ضمان الجودة: أتمتة اختبارات API بـ Karate وواجهات المستخدم بـ Playwright. ثم انتقلت إلى تطوير المنصة: React وGraphQL أولاً، ثم سير العمل والمحفّزات والاتصالات والتنبيهات.",
    },
  },
  {
    rev: "C",
    period: "2024.03",
    role: { en: "Front-end intern", ar: "متدرب واجهات أمامية" },
    org: "PlatForm",
    url: "https://www.platform.ye/",
    notes: {
      en: "Built several sites during the internship, including Ibest and an e-commerce front end in Nuxt.js.",
      ar: "بنيت عدة مواقع خلال التدريب، منها Ibest وواجهة متجر إلكتروني بـ Nuxt.js.",
    },
  },
  {
    rev: "B",
    period: "2024.01 – 2024.03",
    role: { en: "Full-stack intern", ar: "متدرب تطوير متكامل" },
    org: "Temmam",
    url: "https://temmam.com/",
    notes: {
      en: "Front end with Vue and Tailwind; back end with PHP and Laravel. Shipped two Laravel apps, one with Inertia and Vue.",
      ar: "واجهات بـ Vue وTailwind، وخلفيات بـ PHP وLaravel. أنجزت تطبيقين بـ Laravel، أحدهما بـ Inertia وVue.",
    },
  },
  {
    rev: "A",
    period: "2023.02 – 2023.08",
    role: { en: "Intern", ar: "متدرب" },
    org: "Exceed Language Center",
    notes: {
      en: "Administration and placement testing for new students.",
      ar: "أعمال إدارية واختبارات تحديد المستوى للطلاب الجدد.",
    },
  },
];

export const notes: T[] = [
  {
    // TODO: confirm — old resume said "expected 2025".
    en: "BSc Computer Science, Sana'a University, 2021–2025.",
    ar: "بكالوريوس علوم الحاسوب، جامعة صنعاء، 2021–2025.",
  },
  {
    en: "Meta Front-End Developer Professional Certificate, 2022.",
    ar: "شهادة Meta الاحترافية لمطوّري الواجهات الأمامية، 2022.",
  },
  {
    en: "Google IT Support Professional Certificate, 2022.",
    ar: "شهادة Google الاحترافية للدعم التقني، 2022.",
  },
  {
    en: "I work in English and Arabic.",
    ar: "أعمل بالعربية والإنجليزية.",
  },
];
