# محتوای 2026-12-24 — `novakweb.fa`

خروجی رندر روز 2026-12-24 با Remotion (۳۰ فریم بر ثانیه، h264، bt709).
هر پوشه یک سوژه است و شامل `manifest.json` (عنوان، نوع پست، کپشن کامل اینستاگرام، هشتگ‌ها، منابع و توضیح هر ویدیو)، `cover.png` (فریم ۰) و فایل‌های MP4 است.

**3 ریلز · 3 کاروسل · 12 ویدیو**

## ریلزها (۱۰۸۰×۱۹۲۰)

| سوژه | نوع | عنوان | ابعاد | فایل |
| --- | --- | --- | --- | --- |
| [`agentic-video-studio`](./agentic-video-studio/manifest.json) | ریلز | استودیوی ویدیوی ایجنتی: از ایده تا تدوین نهایی | 1080×1920 · 24s | `r2-agentic-video-studio.mp4` |
| [`claude-code-file-transfer`](./claude-code-file-transfer/manifest.json) | ریلز | Claude Code حالا فایل‌ها را مستقیم به اپ‌های کاری می‌فرستد | 1080×1920 · 24s | `r1-claude-code-files.mp4` |
| [`openbot-agent-team`](./openbot-agent-team/manifest.json) | ریلز | OpenBot: یک تیم ایجنت روی لپ‌تاپ خودت، با پلن فعلی‌ات | 1080×1920 · 24s | `r3-openbot-team.mp4` |

## کاروسل‌ها (۱۰۸۰×۱۳۵۰)

| سوژه | نوع | عنوان | ابعاد | فایل |
| --- | --- | --- | --- | --- |
| [`ai-motion-graphics`](./ai-motion-graphics/manifest.json) | کاروسل | سه راه برای موشن گرافیک با هوش مصنوعی (بدون نرم‌افزار سنگین) | 1080×1350 · 14s<br>1080×1350 · 14s<br>1080×1350 · 14s | `c4-ai-motion-s1.mp4`<br>`c4-ai-motion-s2.mp4`<br>`c4-ai-motion-s3.mp4` |
| [`ai-video-models`](./ai-video-models/manifest.json) | کاروسل | سه مدل ویدیویی که این هفته سر و صدا کردن | 1080×1350 · 14s<br>1080×1350 · 14s<br>1080×1350 · 14s | `c5-video-models-s1.mp4`<br>`c5-video-models-s2.mp4`<br>`c5-video-models-s3.mp4` |
| [`shop-agent-stack`](./shop-agent-stack/manifest.json) | کاروسل | سه ایجنت برای فروشگاه آنلاین: برند، تیم فروش، اینفلوئنسر | 1080×1350 · 14s<br>1080×1350 · 14s<br>1080×1350 · 14s | `c6-shop-agents-s1.mp4`<br>`c6-shop-agents-s2.mp4`<br>`c6-shop-agents-s3.mp4` |

## ساختار هر پوشه

```
agentic-video-studio/
├── cover.png                  ← فریم ۰ ویدیوی اول (کاور پست)
├── manifest.json              ← عنوان، نوع، کپشن، هشتگ‌ها، منابع
├── reels/
│   ├── <id>.mp4
│   └── <id>-cover.png         ← کاور همان ویدیو
```

> منبع تصاویر داخل قاب مرورگر: بازسازی رابط کاربری هر ابزار در Remotion (دموی شبیه‌سازی‌شده) — نه اسکرین‌رکورد واقعی.
