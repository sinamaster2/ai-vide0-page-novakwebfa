import React from "react";
import { Still } from "remotion";
import { H, W } from "../shared";
import * as E from "./Editorial";
import * as B from "./Bold";
import * as S from "./Scenes";

/**
 * Registry of the extra layouts (E01…). Each entry = Still id + component + sample props.
 * Sample copy is colloquial Persian on the "AI testing" topic; names/numbers are PLACEHOLDERS for layout review.
 * render: npx remotion still src/index.ts <id> out.png
 */
type Entry = { id: string; component: React.FC<any>; props: Record<string, unknown> };

const entries: Entry[] = [
  {
    id: "x01-ed-tool-intro",
    component: E.EdTool,
    props: {
      index: 1,
      total: 6,
      headline: ["این سایت ۲۰۰۰ تا ابزار", "هوش مصنوعی داره"],
      highlight: ["۲۰۰۰ تا ابزار"],
      body: ["از نوشتن و عکس بگیر تا کدنویسی و ویدیو", "همه‌چی تو یه جا، با فیلتر رایگان"],
      url: "toolhub.example",
      tools: [
        { name: "Writer", tag: "نوشتن", kind: "doc", c1: "#FF8A3D", c2: "#E5423A" },
        { name: "Imager", tag: "تصویرسازی", kind: "image", c1: "#7B5CFF", c2: "#4B2FD6" },
        { name: "Coder", tag: "کدنویسی", kind: "code", c1: "#0057FF", c2: "#003BB3" },
        { name: "Voicer", tag: "صدا", kind: "mic", c1: "#12A36B", c2: "#0B7A50" },
        { name: "Clipper", tag: "ویدیو", kind: "film", c1: "#FF5C8A", c2: "#D1316A" },
        { name: "Chatty", tag: "چت‌بات", kind: "chat", c1: "#22B8E6", c2: "#0B88B8" },
      ],
    },
  },
  {
    id: "x02-ed-resource-list",
    component: E.EdList,
    props: {
      index: 2,
      total: 6,
      headline: ["۵ جا برای یاد گرفتن", "هوش مصنوعی از صفر"],
      highlight: ["از صفر"],
      items: [
        { name: "کتابخونه‌ی پرامپت‌ها", desc: "پرامپت آماده برای هر کاری" },
        { name: "کانال‌های آموزشی یوتیوب", desc: "ویدیوهای کوتاه و پروژه‌محور" },
        { name: "دوره‌های رایگان دانشگاهی", desc: "پایه‌ای و اصولی یاد بگیر" },
        { name: "خبرنامه‌های هفتگی", desc: "هر هفته ۵ دقیقه، به‌روز می‌مونی" },
        { name: "انجمن‌ها و ردیت", desc: "ببین بقیه چی می‌سازن" },
      ],
    },
  },
  {
    id: "x03-ed-quote",
    component: E.EdQuote,
    props: {
      index: 3,
      total: 6,
      lines: ["هوش مصنوعی جات رو نمی‌گیره", "کسی که ازش استفاده می‌کنه", "جات رو می‌گیره"],
      highlight: ["ازش استفاده می‌کنه"],
      who: "یه جمله‌ی معروف تو دنیای تک",
      sub: "برای وقتی که مدام نگرانی",
    },
  },
  {
    id: "x04-ed-stats",
    component: E.EdStats,
    props: {
      index: 4,
      total: 6,
      headline: ["تست ما در یک نگاه", "با عدد و رقم"],
      highlight: ["عدد و رقم"],
      stats: [
        { n: "۴", label: "مدل تست شد" },
        { n: "۱۰", label: "سؤال یکسان" },
        { n: "۳", label: "ساعت وقت گذاشتیم" },
        { n: "۹.۲", label: "بالاترین نمره" },
      ],
      note: "اعداد نمونه‌ان؛ فقط برای دیدن طرح",
    },
  },
  {
    id: "x05-ed-checklist",
    component: E.EdCheck,
    props: {
      index: 5,
      total: 6,
      headline: ["چک‌لیست یه پرامپت", "که جواب درست می‌گیره"],
      highlight: ["جواب درست"],
      items: ["هدفت رو تو یه جمله بنویس", "به مدل یه نقش بده", "یه مثال بزن تا بفهمه چی می‌خوای", "فرمت خروجی رو مشخص کن", "لحن و طول جواب رو بگو", "جواب رو یه بار بازبینی کن"],
      done: 4,
      cta: "ذخیره‌ش کن که یادت نره",
    },
  },
  {
    id: "x06-ed-compare-table",
    component: E.EdCompare,
    props: {
      index: 6,
      total: 6,
      headline: ["مقایسه‌ی سریع ۳ مدل", "کدوم به چه دردی می‌خوره؟"],
      highlight: ["سریع"],
      cols: ["Model A", "Model B", "Model C"],
      rows: [
        { label: "قیمت", v: ["رایگان", "۲۰$", "۱۵$"] },
        { label: "سرعت", v: [true, true, false] },
        { label: "کدنویسی", v: [true, false, true] },
        { label: "فارسی", v: [true, true, false] },
        { label: "تحلیل فایل", v: [false, true, true] },
      ],
      win: 0,
      verdict: "برنده‌ی کلی: مدل A",
    },
  },
  {
    id: "x07-ed-roadmap",
    component: E.EdTimeline,
    props: {
      index: 2,
      total: 6,
      headline: ["برنامه‌ی ۴ هفته‌ای", "برای یاد گرفتن AI"],
      highlight: ["۴ هفته‌ای"],
      steps: [
        { when: "هفته‌ی اول", title: "آشنایی و پرامپت‌نویسی", desc: "روزی ۲۰ دقیقه چت کن و تمرین کن" },
        { when: "هفته‌ی دوم", title: "ابزارهای کاربردی", desc: "برای کار خودت دو تا ابزار انتخاب کن" },
        { when: "هفته‌ی سوم", title: "اتوماسیون ساده", desc: "یه کار تکراری رو خودکار کن" },
        { when: "هفته‌ی چهارم", title: "پروژه‌ی کوچیک", desc: "یه چیز واقعی بساز و منتشر کن" },
      ],
    },
  },
  {
    id: "x08-ed-outro",
    component: E.EdOutro,
    props: {
      index: 6,
      total: 6,
      headline: ["تموم شد! اگه به دردت", "خورد، بقیه‌ش رو نذار بپره"],
      highlight: ["به دردت"],
      actions: [
        { title: "ذخیره کن", desc: "که بعداً راحت پیداش کنی", kind: "save" },
        { title: "بفرست برای رفیقت", desc: "اونی که همیشه می‌پرسه", kind: "send" },
        { title: "فالو کن", desc: "هر روز یه ابزار جدید", kind: "follow" },
      ],
    },
  },
  {
    id: "x09-bold-news-chip",
    component: B.BoldNews,
    props: {
      index: 1, total: 5, tag: "خبر داغ",
      headline: ["یه مدل جدید اومد", "که همه رو شوکه کرد"],
      highlight: ["شوکه کرد"],
      sub: ["سریع‌تر، ارزون‌تر و فارسی‌بلدتر", "ببین چه تغییری تو کارت می‌ده"],
      cta: "ورق بزن، ماجرا رو ببین ←",
    },
  },
  {
    id: "x10-black-hero-nova",
    component: B.BlackHero,
    props: {
      tag: "پرامپت طلایی",
      headline: ["پرامپتی که کار", "۳ ساعته رو", "۱۰ دقیقه می‌کنه"],
      highlight: ["۱۰ دقیقه"],
      sub: ["یه پرامپت ساده و قابل‌کپی", "برای گزارش، ایمیل و خلاصه‌نویسی"],
      cta: "همین الان امتحانش کن",
    },
  },
  {
    id: "x11-blue-bento-tools",
    component: B.BlueBento,
    props: {
      index: 2, total: 6,
      headline: ["۴ ابزار رایگان", "که باید بشناسی"],
      highlight: ["رایگان"],
      cards: [
        { name: "Writer", desc: "متن و کپشن تو ۱۰ ثانیه", kind: "doc", c1: "#FF8A3D", c2: "#E5423A", tag: "نوشتن" },
        { name: "Imager", desc: "از توضیح، عکس می‌سازه", kind: "image", c1: "#7B5CFF", c2: "#4B2FD6", tag: "تصویر" },
        { name: "Coder", desc: "کد می‌نویسه و باگ می‌گیره", kind: "code", c1: "#0057FF", c2: "#003BB3", tag: "کدنویسی" },
        { name: "Voicer", desc: "متن رو به صدا تبدیل می‌کنه", kind: "mic", c1: "#12A36B", c2: "#0B7A50", tag: "صدا" },
      ],
      cta: "لینک همه‌شون تو اسلاید بعد ←",
    },
  },
  {
    id: "x12-blue-pricing-plans",
    component: B.BluePricing,
    props: {
      index: 4, total: 6,
      headline: ["قیمت پلن‌ها", "ارزششو داره؟"],
      highlight: ["ارزششو"],
      plans: [
        { name: "رایگان", price: "۰", unit: "دلار / ماه", feats: ["برای شروع و تست", "محدودیت پیام روزانه"] },
        { name: "حرفه‌ای", price: "۲۰", unit: "دلار / ماه", feats: ["بدون محدودیت تقریباً", "مدل‌های قوی‌تر"], hot: true },
        { name: "تیمی", price: "۳۰", unit: "دلار / نفر", feats: ["کار گروهی", "پنل مدیریت"] },
      ],
    },
  },
  {
    id: "x13-mascot-desk",
    component: S.MascotDesk,
    props: {
      headline: ["کارای تکراریت رو", "بسپار به نوا"],
      highlight: ["بسپار به نوا"],
      sub: ["اتوماسیون ساده، بدون یه خط کدنویسی"],
      chips: [{ t: "ایمیل", kind: "chat" }, { t: "گزارش", kind: "chart" }, { t: "پست", kind: "image" }],
      cta: "یاد بگیر چطوری ←",
    },
  },
  {
    id: "x14-iso-stairs",
    component: S.IsoStairs,
    props: {
      headline: ["از ایده تا درآمد", "تو ۳ پله"],
      highlight: ["۳ پله"],
      steps: [
        { title: "ایده", desc: "یه مشکل واقعی پیدا کن" },
        { title: "ساخت", desc: "با ابزار AI نمونه بساز" },
        { title: "درآمد", desc: "بفروش و بهترش کن" },
      ],
    },
  },
  {
    id: "x15-signpost-decision",
    component: S.Signpost,
    props: {
      headline: ["رایگان یا پولی؟", "کدوم رو انتخاب کنم"],
      highlight: ["کدوم"],
      left: { sign: "پولی", pros: ["مدل قوی‌تر", "بدون محدودیت"] },
      right: { sign: "رایگان", pros: ["بدون هزینه", "برای شروع عالیه"] },
      mid: "انتخاب؟",
    },
  },
  {
    id: "x16-split-before-after",
    component: S.SplitBA,
    props: {
      headline: ["گزارش هفتگی", "قبل و بعد از AI"],
      highlight: ["بعد از AI"],
      before: { n: "۳ ساعت", label: "قبل", desc: "نوشتن دستی و خسته‌کننده" },
      after: { n: "۱۰ دقیقه", label: "بعد", desc: "با یه پرامپت آماده، تموم!" },
    },
  },
  {
    id: "x17-myth-vs-fact",
    component: B.MythFact,
    props: {
      index: 3, total: 6,
      headline: ["هوش مصنوعی", "همیشه راست می‌گه؟"],
      highlight: ["راست می‌گه"],
      myth: ["هرچی بگه حتماً درسته", "نیازی به چک کردن نیست"],
      fact: ["گاهی با اعتمادبه‌نفس غلط می‌گه", "مهم‌ها رو حتماً دوباره چک کن"],
    },
  },
  {
    id: "x18-big-question-orange",
    component: B.BigQuestion,
    props: {
      headline: ["هوش مصنوعی شغلت", "رو می‌گیره؟"],
      highlight: ["شغلت"],
      chips: ["بله", "نه", "بستگی داره"],
      cta: "نظرت رو بنویس زیر پست",
    },
  },
  {
    id: "x19-terminal-steps",
    component: B.TerminalSteps,
    props: {
      index: 3, total: 6,
      headline: ["نصب پروژه", "تو ۳ تا دستور"],
      highlight: ["۳ تا دستور"],
      steps: [
        { note: "اول پروژه رو بساز", cmd: "npm create vite@latest my-app" },
        { note: "بعد پکیج‌ها رو نصب کن", cmd: "cd my-app && npm install" },
        { note: "آخرم اجراش کن", cmd: "npm run dev" },
      ],
      cta: "کپی کن، بزن، تموم!",
    },
  },
  {
    id: "x20-apps-collage-light",
    component: S.AppsCollage,
    props: {
      headline: ["اپ‌هایی که", "هوش مصنوعی رو ساده کردن"],
      highlight: ["ساده کردن"],
      sub: ["بدون پیچیدگی، همه‌شون رو از گوشیت امتحان کن"],
      model: "Model A",
      question: ["یه ایمیل کاری مؤدبانه", "بنویس لطفاً"],
      answer: ["سلام و وقت بخیر،", "ممنون از پیام شما؛", "در خدمتم..."],
      score: "9/10",
    },
  },
  {
    id: "x21-blue-index-nine",
    component: B.BlueIndex,
    props: {
      headline: ["۹ ابزار هوش مصنوعی", "که کارت رو راه می‌اندازن"],
      highlight: ["۹ ابزار"],
      items: [
        { name: "نوشتن متن", kind: "doc", c1: "#FF8A3D", c2: "#E5423A" },
        { name: "ساخت عکس", kind: "image", c1: "#7B5CFF", c2: "#4B2FD6" },
        { name: "کدنویسی", kind: "code", c1: "#0057FF", c2: "#003BB3" },
        { name: "تبدیل صدا", kind: "mic", c1: "#12A36B", c2: "#0B7A50" },
        { name: "ساخت ویدیو", kind: "film", c1: "#FF5C8A", c2: "#D1316A" },
        { name: "چت‌بات", kind: "chat", c1: "#22B8E6", c2: "#0B88B8" },
        { name: "تحلیل داده", kind: "chart", c1: "#FFB000", c2: "#E08A00" },
        { name: "اتوماسیون", kind: "bolt", c1: "#6C7BFF", c2: "#3B49D6" },
        { name: "خلاصه‌سازی", kind: "doc", c1: "#34C3A0", c2: "#0E8E72" },
      ],
      cta: "ذخیره کن تا بعداً پیداشون کنی",
    },
  },
  {
    id: "x22-outro-black",
    component: B.OutroBlack,
    props: {
      headline: ["اگه به دردت خورد،", "فالو کن و ذخیره‌ش کن"],
      highlight: ["فالو کن"],
      sub: ["هر روز یه ابزار یا ترفند جدید", "از دنیای هوش مصنوعی"],
    },
  },
  {
    id: "x23-poll-a-or-b",
    component: B.PollVS,
    props: {
      headline: ["کدوم رو انتخاب", "می‌کنی؟"],
      highlight: ["انتخاب"],
      a: ["مدل سریع", "ولی ساده‌تر"],
      b: ["مدل دقیق", "ولی کمی کندتر"],
      cta: "جوابت رو کامنت کن",
    },
  },
  {
    id: "x24-tier-list",
    component: B.TierList,
    props: {
      index: 2, total: 5,
      headline: ["تیرلیست ابزارهای", "نوشتن با AI"],
      highlight: ["تیرلیست"],
      tiers: [
        { label: "S", color: "#E5423A", items: ["Model A", "Model B"] },
        { label: "A", color: "#FF8A1F", items: ["Model C", "Model D", "Model E"] },
        { label: "B", color: "#FFD400", ink: "#0B101B", items: ["Model F", "Model G"] },
        { label: "C", color: "#12A36B", items: ["Model H"] },
      ],
    },
  },
];

export const EXTRA_IDS = entries.map((e) => e.id);

export const ExtraStills: React.FC = () => (
  <>
    {entries.map((e) => (
      <Still key={e.id} id={e.id} component={e.component} width={W} height={H} defaultProps={e.props} />
    ))}
  </>
);
