// Single source of truth for everything the site says about Moh'd.
// Sources: CV v1.0.3 (public/files, file dated 2026-11-30), old resume site (QA start, Temmam/PlatForm details), GitHub profile + repos.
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
  intro: {
    en: "Software engineer at fastn.ai, an AI integration platform. I build connectors for platforms like HubSpot, BigCommerce and Airtable, move customers from the old version of the platform to the new one, and debug production integrations from logs and traces, working directly with the customer's engineers. I started there in QA, and before that built full-stack and AI projects for clients.",
    ar: "مهندس برمجيات في fastn.ai، منصة تكامل بالذكاء الاصطناعي. أبني موصّلات لمنصات مثل HubSpot وBigCommerce وAirtable، وأنقل العملاء من الإصدار القديم للمنصة إلى الجديد، وأتتبّع أعطال التكاملات في الإنتاج من السجلات، بالعمل مباشرة مع مهندسي العميل. بدأت هناك في ضمان الجودة، وقبلها بنيت مشاريع ويب كاملة (واجهة وخلفية) ومشاريع ذكاء اصطناعي لعملاء.",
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
      en: "AI integration platform. I build connectors (Cin7 Core, HubSpot, Akeneo, BigCommerce, Airtable), migrate customers from v1 to v2, and built an AI workflow builder and a voice-command feature that 10,000+ people use to create workflows in plain language.",
      ar: "منصة تكامل بالذكاء الاصطناعي. أبني موصّلات (Cin7 Core وHubSpot وAkeneo وBigCommerce وAirtable)، وأنقل العملاء من الإصدار الأول إلى الثاني، وبنيت أداة لبناء سير العمل بالذكاء الاصطناعي وميزة أوامر صوتية يستخدمهما أكثر من 10 آلاف شخص.",
    },
    stack: ["REST", "GraphQL", "OAuth2", "PostgreSQL", "MCP"],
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
  { value: 10, suffix: { en: "k+", ar: " آلاف+" }, label: { en: "people use the AI workflow features I built", ar: "شخص يستخدمون ميزات سير العمل بالذكاء الاصطناعي التي بنيتها" } },
];

// downloadable documents, served from public/files
export const documents = {
  cv: "/files/Mohammed-Al-Sulami-CV.pdf",
  letter: "/files/Mohammed-Al-Sulami-Cover-Letter.pdf",
};

export const stack = [
  "TypeScript", "React", "Next.js", "Node.js", "NestJS", "GraphQL", "PostgreSQL", "MongoDB",
  "Vue", "Nuxt", "Laravel", "Playwright", "Karate", "Docker", "Kubernetes", "AWS", "Kafka",
  "Temporal", "Supabase", "OAuth2", "Webhooks", "Tailwind", "MCP",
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
    role: { en: "Software engineer, integrations & platform", ar: "مهندس برمجيات، التكاملات والمنصة" },
    org: "fastn.ai",
    url: "https://fastn.ai/",
    notes: {
      en: "API connectors for Cin7 Core, HubSpot, Akeneo, BigCommerce and Airtable. v1 to v2 customer migrations with parity reviews and regression tests. Urgent production fixes for HP and Perigon. Slack failure alerting, a week-long load test on a high-volume webhook, and work on the UCL and MCP gateways. Started in QA with Karate and Playwright.",
      ar: "موصّلات API لـ Cin7 Core وHubSpot وAkeneo وBigCommerce وAirtable. ترحيل العملاء من الإصدار الأول إلى الثاني مع مراجعة تطابق بين الإصدارين واختبارات انحدار. إصلاحات عاجلة في الإنتاج لـ HP وPerigon. تنبيهات الأعطال إلى Slack، واختبار حمل استمر أسبوعاً على webhook في الإنتاج يستقبل حجماً كبيراً من الطلبات، والعمل على بوابات UCL وMCP. بدأت في ضمان الجودة بـ Karate وPlaywright.",
    },
  },
  {
    rev: "C",
    period: "2024.03 – 2024.07",
    role: { en: "Full-stack engineer", ar: "مهندس تطوير متكامل" },
    org: "Platform.ye",
    url: "https://www.platform.ye/",
    notes: {
      en: "UI animations and interactive pieces, and front-end performance work that cut page load times by an estimated 30%. Sites included Ibest and an e-commerce front end in Nuxt.js.",
      ar: "تحريك الواجهات وعناصر تفاعلية، وتحسين أداء خفّض زمن تحميل الصفحات بنحو 30% بحسب التقدير. من المواقع: Ibest وواجهة متجر إلكتروني بـ Nuxt.js.",
    },
  },
  {
    rev: "B",
    period: "2024.01 – 2024.03",
    role: { en: "Full-stack engineer", ar: "مهندس تطوير متكامل" },
    org: "Temmam Light",
    url: "https://temmam.com/",
    notes: {
      en: "Back end in PHP, Laravel and Node.js; front end in Vue and Tailwind. Built two Laravel apps, one with Inertia and Vue.",
      ar: "الخلفية بـ PHP وLaravel وNode.js، والواجهات بـ Vue وTailwind. بنيت تطبيقين بـ Laravel، أحدهما بـ Inertia وVue.",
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
  {
    rev: "0",
    period: "2022.09 –",
    role: { en: "Freelance engineer", ar: "مهندس مستقل" },
    org: "Self-employed",
    url: "https://madar.services/",
    notes: {
      en: "Websites and web apps for clients, and AI workflows that raised user engagement by an estimated 15%.",
      ar: "مواقع وتطبيقات ويب لعملاء، وسير عمل بالذكاء الاصطناعي رفع تفاعل المستخدمين بنحو 15% بحسب التقدير.",
    },
  },
];

export const notes: T[] = [
  {
    en: "BSc Computer Science, Sana'a University, 2021–2025. Final grade 3.76.",
    ar: "بكالوريوس علوم الحاسوب، جامعة صنعاء، 2021–2025. المعدل النهائي 3.76.",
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
