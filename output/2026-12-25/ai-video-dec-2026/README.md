# بستهٔ «اخبار و ترندهای روز» — ویدیوی AI (دی ۱۴۰۴)

پک آماده برای پیج اینستاگرام **@novakweb.fa** — بخش «اخبار و ترندهای روز».

- تاریخ: ۲۰۲۶-۱۲-۲۵
- مسیر: `output/2026-12-25/ai-video-dec-2026/`
- لاین محتوا: `news_trends`
- مخاطب: کاملاً غیرفنی (تولیدکنندگان محتوا، مدیران کسب‌وکار، صاحبان فروشگاه آنلاین)
- وضعیت: **پیش‌نویس کامپوننت و JSON؛ بدون رندر MP4**

## خروجی این بسته
1. **۱ پست اسلایدی (کاروسل — ۴ اسلاید)** به ابعاد `1080×1350`:
   - `av-cover` — کاور: اخبار و ترندهای ویدیوی AI
   - `av-veo` — Google Veo 3.1 (تصویر و صدا با هم)
   - `av-kling` — Kling 4.5 Preview (تا ۴۵ ثانیه در یک کلیپ)
   - `av-runway` — Runway Gen-4.5 (کنترل دوربین مثل فیلمبردار)
2. **۱ ریلز** به ابعاد `1080×1920`:
   - `reel-av-reel-veo` — Veo 3.1: ویدیویی که انگار با دوربینه

## قانون قطعی رسانه (شرط انتشار)
طبق SKILL.md §۶، هر ویدیوی خبری باید **فایل ویدیوی دموی واقعی از منبع** (X / یوتیوب / سایت رسمی ابزار) داشته باشد و داخل قاب Remotion قرار بگیرد؛ ساخت ویدیوی انیمیشنی خالی ممنوع است.

در این بسته:
- هر اسلاید و ریلز به یک **منبع واقعی و عمومی** متصل است؛ آدرس در `manifest.json` → `source_url` و در `stories.json`/`reels.json` → `url` ثبت شده است.
- فوتیج از همان منبع با `fetch-clips.sh` دانلود می‌شود؛ هیچ جایگزین انیمیشنی ساخته نمی‌شود.
- کامپوننت‌ها از `staticFile` استفاده می‌کنند و در صورت نبود فایل واقعی، رندر با خطا متوقف می‌شود؛ این یک fallback انیمیشنی نیست.
- **وضعیت فعلی `pending_fetch` است.** فایل‌های باینری `.mp4` در این محیط دانلود و کامیت نشده‌اند. تا زمانی که اسکریپت موفق نشده و همهٔ فایل‌ها بررسی نشوند، رندر و انتشار forbidden است.

> آدرس قبلی Veo به دلیل خصوصی بودن جایگزین شد؛ منبع فعلی `https://www.youtube.com/watch?v=8Uf6OO-XG00` از کانال رسمی Google DeepMind و عمومی است. برای دریافت باینری به `yt-dlp` + `ffmpeg` و اینترنت نیاز است.

## ساختار پوشه
```
ai-video-dec-2026/
├── page.json            # هندل پیج
├── stories.json         # دادهٔ ۴ اسلاید کاروسل (NewsCard)
├── reels.json           # دادهٔ ۱ ریلز (Reel)
├── manifest.json        # تحقیق روزانه، منبع، موضوع، کپشن و وضعیت رسانه
├── fetch-clips.sh       # دانلود فوتیج واقعی از منبع
├── README.md
├── package.json / tsconfig.json
├── public/
│   ├── fonts/           # Edameh + IRANSansX
│   ├── clips/.gitkeep   # خروجی دانلود: clips/<id>.mp4
│   └── reels/.gitkeep   # خروجی دانلود: reels/<id>.mp4
└── src/                 # کامپوننت‌های Remotion
    ├── index.ts, Root.tsx, NewsCard.tsx, font.ts
    ├── ui/{MacFrame,Highlight}.tsx
    └── reel/{Reel,Typed,fonts}.tsx + typing.ts
```

## نحوهٔ پیش‌نمایش و رندر (بعد از دریافت فوتیج)
```bash
./fetch-clips.sh                       # ۱) دانلود فوتیج واقعی از منبع
npm install                            # ۲)
npm run typecheck                      # ۳) بررسی TypeScript
npx remotion studio src/index.ts       # ۴) پیش‌نمایش
# ریلز؛ خروجی جدا از فایل منبع است:
npx remotion render src/index.ts reel-av-reel-veo reels/av-reel-veo.mp4
# هر اسلاید (1080x1350):
npx remotion render src/index.ts av-cover  carousels/av-cover.mp4
npx remotion render src/index.ts av-veo    carousels/av-veo.mp4
npx remotion render src/index.ts av-kling  carousels/av-kling.mp4
npx remotion render src/index.ts av-runway carousels/av-runway.mp4
```

## منابع و نتیجهٔ تحقیق روزانه (۲۰۲۶-۱۲-۲۵)
- **X:** پست رسمی Kling 4.5 Preview و OpenBot؛ همچنین آرشیو رسمی Veo برای context.
- **Reddit:** بحث‌های `r/artificial` دربارهٔ انتخاب ابزار ویدیوی AI و حفظ پیوستگی شات‌ها؛ به عنوان background، نه خبر تازهٔ ۴۸ ساعت اخیر.
- **Product Hunt:** OpenBot (workspace ایجنت‌ها) و HeyGen (ویدیو با کمک ایجنت).
- **خبرنامه‌ها/رسانه‌های معتبر:** Anthropic/Claude Code changelog، Google Gemini Omni، Kling official feature page و Runway changelog.

ترندهای شناسایی‌شده: (۱) ویدیوی AI برای کسب‌وکارهای کوچک — **انتخاب شده**؛ (۲) Kling 4.5 Preview — **انتخاب شده**؛ (۳) Runway Gen-4.5 — **انتخاب شده**؛ (۴) Gemini Omni و ویرایش مکالمه‌محور ویدیو — context برای پست بعدی؛ (۵) Claude Opus 5.6/Sonnet 5.6 و Claude Code — اسکن شد، به دلیل مخاطب غیرفنی کنار گذاشته شد؛ (۶) OpenBot و تیم‌های ایجنت — اسکن شد، برای پست تخصصی بعدی ثبت شد.

جزئیات URLها، تاریخ‌ها و دلیل انتخاب/کنار گذاشتن هر ترند در `manifest.json` → `daily_research` آمده است.
