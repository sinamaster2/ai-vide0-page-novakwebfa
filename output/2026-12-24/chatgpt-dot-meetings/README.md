# novakweb.fa — کاروسل خبری آزمایشی (۲۴ دسامبر ۲۰۲۶)

**وضعیت: `review_required`** — فقط برای بررسی انسانی. MP4 نهایی رندر نشده و هیچ انتشار، زمان‌بندی Buffer یا ارسال به اینستاگرام انجام نشده است.

## موضوع
«جلسه تموم نشده، کارها آماده‌ست» — قابلیت یادداشت‌برداری زندهٔ **ChatGPT dot** در جلسه‌ها، با سه اسلاید و سه تصویر رسمی OpenAI.

## مدیای رسمی هر اسلاید
- اسلاید ۱ (`media/slide1.jpg`): گرافیک رسمی OpenAI از خلاصهٔ جلسه و پیشنهاد کارها (بازنشرشده توسط blog.dvx.ventures با ذکر منبع OpenAI).
- اسلاید ۲ (`media/slide2.png`): فریم از راهنمای رسمی OpenAI / ChatGPT Learn (`learn.chatgpt.com/docs/dots/meetings`) با یادآور تقویم و مراحل Consent، Take notes، Ask privately، Stop، Find notes.
- اسلاید ۳ (`media/slide3.png`): اسکرین‌شات رسمی مرکز راهنمایی OpenAI (`help.openai.com/en/articles/20001546-the-meetings-plugin-in-chatgpt`) با My notes، Summary و Action items.

اصل فایل‌ها و توضیح منبع در `source/SOURCES.md` آمده است. پیش از انتشار، بررسی حقوق بازنشر دو تصویر بازنشرشده توسط انسان لازم است.

## تنظیمات Remotion
- سه ترکیب `Still` با اندازهٔ `1080×1350`: `chatgpt-dot-meetings-s1`, `chatgpt-dot-meetings-s2`, `chatgpt-dot-meetings-s3`.
- هویت بصری از `template/`: `GridBackdrop` روشن گرید نقطه‌ای، `MacWindow` گوشه‌گرد، آبی `#0057FF`، زرد `#FFD400`، Edameh برای تیتر (عرض امن ۹۴۰)، IRANSansX برای متن، کاور آماده در فریم ۰.
- بررسی بدون رندر نهایی:
  ```bash
  npm install
  npm run check:still
  ```
  برای اسلایدهای ۲ و ۳: `npx remotion still src/index.ts chatgpt-dot-meetings-s2 /tmp/s2.png` و به همین ترتیب برای `s3`.

جزئیات متن اسلایدها، کپشن پیشنهادی، منبع، دلیل تازگی و محدودیت‌ها در `manifest.json` است.
