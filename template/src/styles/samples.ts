/**
 * Sample content (topic: testing AI models) for the six post-slide styles.
 * Copy is intentionally colloquial Persian. Scores / model names are PLACEHOLDERS for layout review only.
 */
import type { Style1CoverProps, Style1SlideProps } from "./Style1Voxel";
import type { Style2CoverProps, Style2SlideProps } from "./Style2Editorial";
import type { Style3CoverProps, Style3SlideProps } from "./Style3Gradient";
import type { Style4CoverProps, Style4SlideProps } from "./Style4Bold";
import type { Style5Props } from "./Style5Duo";
import type { Style6Props } from "./Style6Prompt";

/* ---------- Style 1: voxel mascot ---------- */
export const style1Cover: Style1CoverProps = {
  tag: "تست واقعی هوش مصنوعی",
  headline: ["کدوم هوش مصنوعی", "واقعاً بهتره؟"],
  highlight: ["واقعاً بهتره"],
  sub: ["یه سؤال یکسان دادم به ۴ تا مدل", "ببین کی بهترین جواب رو داد"],
  cta: "ورق بزن، نتیجه رو ببین ←",
};

export const style1Slide: Style1SlideProps = {
  index: 2,
  total: 6,
  headline: ["تست اول: کدنویسی", "کی بهتر کد زد؟"],
  highlight: ["بهتر کد زد"],
  items: [
    { name: "Model A", score: "9.5", note: "کد تمیز بود و خودش توضیح هم داد" },
    { name: "Model B", score: "9.0", note: "سریع‌ترین جواب رو همین داد" },
    { name: "Model C", score: "8.0", note: "یه باگ کوچیک داشت، ولی درستش کرد" },
  ],
  bubble: ["جمع‌بندی: برای کدنویسی", "مدل A رو انتخاب کن"],
};

/* ---------- Style 2: editorial minimal ---------- */
export const style2Cover: Style2CoverProps = {
  index: 1,
  total: 6,
  headline: ["تست ۴ هوش مصنوعی", "با یه سؤال یکسان"],
  highlight: ["یه سؤال یکسان"],
  body: ["همه‌شون رو با یه سؤال امتحان کردم", "ببین کدوم واقعاً به درد می‌خوره"],
  board: [
    { name: "Model A", value: 92, label: "9.2" },
    { name: "Model B", value: 86, label: "8.6" },
    { name: "Model C", value: 78, label: "7.8" },
    { name: "Model D", value: 64, label: "6.4" },
  ],
};

export const style2Slide: Style2SlideProps = {
  index: 3,
  total: 6,
  headline: ["سؤالی که ازشون پرسیدم"],
  highlight: ["پرسیدم"],
  body: ["یه سؤال ساده که جواب سرسری نمی‌پذیره", "عیناً همینو تو هر ۴ مدل زدم"],
  model: "Model A",
  question: ["یه ایمیل کاری مؤدبانه بنویس", "که پیشنهاد همکاری رو رد کنه"],
  answer: ["سلام و وقت بخیر،", "ممنون از پیشنهاد خوبتون؛ متأسفانه", "فعلاً امکان همکاری ندارم، ولی..."],
  score: "9/10",
};

/* ---------- Style 3: gradient + phone + step cards ---------- */
export const style3Cover: Style3CoverProps = {
  index: 1,
  total: 6,
  headline: ["۴ تا هوش مصنوعی", "رو تست کردم!"],
  highlight: ["تست کردم"],
  chips: ["۴ مدل", "۱ سؤال", "۱۰ نمره"],
  model: "Model A",
  question: ["بهترین ابزار برای", "ساخت سایت کدومه؟"],
  answer: ["بستگی به هدفت داره؛", "برای شروع سریع، یه ابزار", "بدون‌کد گزینه خوبیه."],
  score: "9/10",
};

export const style3Slide: Style3SlideProps = {
  index: 2,
  total: 6,
  title: ["طریقه تست:"],
  highlight: ["تست"],
  steps: [
    ["یه سؤال یکسان", "برای همه انتخاب کن"],
    ["همونو بدون تغییر", "تو هر مدل بفرست"],
    ["جواب‌ها رو از ۱۰", "نمره بده و مقایسه کن"],
  ],
  model: "Model B",
  question: ["همین سؤال رو", "جواب بده لطفاً"],
  answer: ["حتماً! اینم جواب:", "اول هدفت رو مشخص کن،", "بعد ابزار رو انتخاب کن."],
  score: "8/10",
};

/* ---------- Style 4: bold typography ---------- */
export const style4Cover: Style4CoverProps = {
  tag: "نتیجه تست",
  hero: "۴",
  heroNote: ["۴ مدل، ۱ سؤال", "فقط ۱ برنده!"],
  headline: ["این هوش مصنوعی", "همه رو جا گذاشت!"],
  highlight: ["جا گذاشت"],
  foot: "نتیجه کامل تو اسلاید بعد",
};

export const style4Slide: Style4SlideProps = {
  index: 2,
  total: 6,
  kicker: "تست کدنویسی",
  stat: "۹۲٪",
  statLabel: ["نمره‌ی برنده‌ی تست کدنویسی", "بقیه خیلی عقب موندن"],
  bars: [
    { name: "Model A", value: 92, label: "92" },
    { name: "Model B", value: 81, label: "81" },
    { name: "Model C", value: 70, label: "70" },
  ],
  headline: ["برنده با فاصله", "از بقیه جلو زد"],
  highlight: ["با فاصله"],
};

/* ---------- Style 5: duo mockups ---------- */
export const style5Cover: Style5Props = {
  pills: ["AI Test", "novakweb.fa", "2026"],
  headline: ["مدل A یا مدل B؟", "کدوم برنده‌ست؟"],
  highlight: ["کدوم برنده‌ست"],
  a: {
    label: "مدل A",
    chat: { model: "Model A", question: ["یه خلاصه‌ی ۳ خطی", "از این مقاله بده"], answer: ["۱. مقاله درباره‌ی ...", "۲. نتیجه اصلی ...", "۳. پیشنهاد نویسنده ..."], score: "9/10" },
  },
  b: {
    label: "مدل B",
    chat: { model: "Model B", question: ["یه خلاصه‌ی ۳ خطی", "از این مقاله بده"], answer: ["مقاله‌ی خیلی خوبیه و", "چند نکته داره که", "می‌تونم توضیح بدم..."], score: "7/10" },
  },
  badge: "VS",
  verdict: ["دقیق‌تر بود", "پرحرف‌تر بود"],
};

export const style5Slide: Style5Props = {
  pills: ["Before / After", "novakweb.fa", "2026"],
  headline: ["فقط پرامپتت رو", "عوض کن!"],
  highlight: ["پرامپتت"],
  a: {
    label: "قبل: پرامپت معمولی",
    chat: { model: "Model A", question: ["یه متن تبلیغاتی", "بنویس"], answer: ["محصول ما بهترینه!", "همین حالا بخرید."], score: "4/10" },
  },
  b: {
    label: "بعد: پرامپت دقیق",
    chat: { model: "Model A", question: ["برای مخاطب ۲۰ ساله،", "لحن صمیمی، ۳ جمله"], answer: ["ببین، این یکی فرق داره!", "خسته‌ای از ... ؟ پس", "این مخصوص خودته."], score: "9/10" },
  },
  badge: "→",
  verdict: ["جواب کلی و سرسری", "جواب دقیق و کاربردی"],
};

/* ---------- Style 6: prompt box ---------- */
const FULL_PROMPT = [
  "تو یه داور بی‌طرف هوش مصنوعی هستی.",
  "این سؤال رو به ۴ مدل دادم: [سؤال تستت]",
  "جواب هر مدل رو پایین می‌چسبونم.",
  "۱) به هر جواب از ۱۰ نمره بده.",
  "۲) دقت و سرعت و خلاقیت رو جدا بسنج.",
  "۳) اشتباه‌های هر مدل رو کوتاه بگو.",
  "۴) آخرش بگو کدوم برای کار من بهتره.",
  "جواب‌ها: [اینجا بچسبون]",
];

export const style6Cover: Style6Props = {
  index: 1,
  total: 6,
  theme: "dark",
  headline: ["پرامپتی که هر هوش مصنوعی", "رو محک می‌زنه"],
  highlight: ["محک می‌زنه"],
  prompt: FULL_PROMPT.slice(0, 6),
  boxTitle: "PROMPT.txt",
  cta: "اسکرین‌شات بگیر و ذخیره کن",
  note: ["نسخه کاملش تو اسلاید بعدیه"],
};

export const style6Slide: Style6Props = {
  index: 6,
  total: 6,
  theme: "light",
  headline: ["پرامپت کامل،", "آماده‌ی اسکرین‌شات"],
  highlight: ["اسکرین‌شات"],
  prompt: FULL_PROMPT,
  boxTitle: "PROMPT.txt",
  cta: "اسکرین‌شات بگیر و ذخیره کن",
  note: ["جاهای رنگی رو با سؤال خودت عوض کن"],
};
