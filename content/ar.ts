import type { Dictionary } from "./types";

// ✏️ عدّل المحتوى العربي من هنا.
// الروابط المشتركة (GitHub، الإيميل…) موجودة في ./profile.ts
import { profile } from "./profile";

export const ar: Dictionary = {
  meta: {
    title: "أحمد قوصة — مطور Full-stack",
    description:
      "الموقع الشخصي لأحمد قوصة، مطور Full-stack يبني تطبيقات ويب سريعة ومدروسة.",
  },
  nav: {
    about: "عني",
    skills: "المهارات",
    projects: "المشاريع",
    journey: "مسيرتي",
    contact: "تواصل",
    switchLang: "EN",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
  },
  ui: {
    station: "المحطة",
    flight: "تقدم الرحلة",
    altitude: "الارتفاع",
    km: "كم",
    transmission: "إرسال وارد",
    planet: "الكوكب",
    projectsHint: "اختر كوكباً لتستكشف المشروع",
    signal: "القناة مفتوحة — بانتظار إشارتك",
  },
  hero: {
    status: "متاح لمهمات جديدة",
    greeting: "مرحباً أيها الكون — أنا",
    name: "أحمد قوصة",
    role: "مطوّر Full-stack",
    tagline:
      "أبني تطبيقات ويب سريعة ومدروسة — من الواجهة التي تلمسها، إلى السيرفرات وقواعد البيانات التي تدور خلفها.",
    ctaPrimary: "استكشف أعمالي",
    ctaSecondary: "تواصل معي",
    scroll: "انزل للإقلاع",
  },
  about: {
    kicker: "٠١ · عنّي",
    title: "ملخّص المهمّة",
    paragraphs: [
      "أنا مطوّر Full-stack أحب تحويل الأفكار إلى منتجات يستمتع الناس باستخدامها. أهتم بالبنية النظيفة في الـ Backend، وبالتجربة السلسة وسهلة الوصول في الـ Frontend.",
      "معظم شغلي في عالم JavaScript — React و Next.js على الواجهة، و Laravel وقواعد بيانات SQL و NoSQL على السيرفر — ودائماً أستكشف أدوات جديدة لأبني برمجيات أفضل وأسرع.",
    ],
    stats: [
      { value: "+3", label: "سنوات من البناء" },
      { value: "+3", label: "مشروع منجز" },
      { value: "∞", label: "فضول" },
    ],
  },
  skills: {
    kicker: "٠٢ · المهارات",
    title: "أدوات المركبة",
    groups: [
      {
        title: "الواجهات (Frontend)",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML & CSS"],
      },
      {
        title: "الخوادم (Backend)",
        items: ["Laravel", "REST APIs", "Auth & Security", "Prisma"],
      },
      {
        title: "قواعد البيانات",
        items: ["MaryaDB", "Nosql", "MySQL", "Redis"],
      },
      {
        title: "أدوات و DevOps",
        items: ["Git & GitHub", "Docker", "Vercel", 'Railway', "Figma"],
      },
    ],
  },
  projects: {
    kicker: "٠٣ · المشاريع",
    title: "عوالم بنيتها",
    liveLabel: "عرض مباشر",
    codeLabel: "الكود",
    items: [
      {
        title: "UrbanFit API",
        description:
          "منصّة تجارة إلكترونية كاملة فيها بحث عن المنتجات، سلة، دفع آمن، ولوحة تحكم لإدارة الطلبات.",
        tags: ["Laravel", "MySQL", "Rast API", "Auth", 'Elquant'],
        live: profile.placeholderLink,
        code: profile.github,
        planet: ["#8bef77", "#0f430a"],
      },
      {
        title: "UrbanFit Store",
        description:
          "تطبيق محادثة لحظي فيه غرف، مؤشر الكتابة، وحالة الاتصال، مبني على WebSockets.",
        tags: ["React", "Next.js", "API", "Proxi"],
        live: profile.placeholderLink,
        code: profile.github,
        planet: ["#40e01f", "#18680d"],
      },
      {
        title: "Income Managment",
        description:
          "برنامج لادارة المصروفات الشهرية والمشتريات والدخل  ",
        tags: ["Laravel", "Blade", "Elquant", "Auth"],
        live: profile.placeholderLink,
        code: profile.github,
        planet: ["#b6f5a8", "#238f12"],
      },
    ],
  },
  journey: {
    kicker: "٠٤ · مسيرتي",
    title: "سجل الرحلة",
    workLabel: "عمل",
    educationLabel: "تعليم",
    items: [
      {
        period: "2024 — الآن",
        title: "مطوّر Full-stack",
        place: "عمل حر",
        description:
          "تصميم وتسليم تطبيقات ويب كاملة للعملاء — من تصميم قاعدة البيانات حتى النشر.",
        kind: "work",
      },
      
      {
        period: "2020 — 2024",
        title: "بكالوريوس تكنولوجيا المعلومات - حوسبة الويب",
        place: "الجامعة الاسلامية - غزة",
        description:
          "تركيز على هندسة البرمجيات، هياكل البيانات، قواعد البيانات وتقنيات الويب.",
        kind: "education",
      },
      {
        period: "2019 — 2020",
        title: "هاوي برمجة",
        place: "تعليم ذاتي",
        description:
                 "شخص شغوف ويحب التعلم اشباء برمجة وبمشي كان ورا طموحو والان بفضل الله خريج كلية تكنولوجيا المعلومات ",
        kind: "work",
      },
    ],
  },
  contact: {
    kicker: "٠٥ · تواصل",
    title: "افتح قناة اتصال",
    text: "عندك فكرة مشروع، فرصة عمل، أو بس حابب تسلم؟ بريدي مفتوح دائماً — وبرد عليك بأسرع وقت.",
    emailLabel: "راسلني بالإيميل",
    copyLabel: "نسخ الإيميل",
    copiedLabel: "تم النسخ",
    email: profile.email,
    socials: profile.socials,
  },
  footer: {
    line: "صنع بين النجوم",
    built: "بني باستخدام Next.js و Three.js",
  },
};
