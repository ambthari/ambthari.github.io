# عبدالملك الثاري / ambthari.com

موقع شخصي عربي بسيط واحترافي، جاهز للنشر على GitHub Pages.

## البنية

```
├── index.html              # الصفحة الرئيسية (نقطة الدخول)
├── css/styles.css          # أنماط مخصصة فوق Tailwind
├── js/main.js              # تفاعلات خفيفة (السنة، التمرير)
├── images/
│   └── Abdulmalik-Althari.png
└── README.md
```

## التشغيل محلياً

افتح `index.html` في المتصفح، أو استخدم خادماً محلياً بسيطاً:

```bash
npx serve .
```

## النشر على GitHub Pages

1. ادفع المستودع إلى GitHub (مثلاً `ambthari.github.io`)
2. من إعدادات المستودع → **Pages** → المصدر: فرع `main` / المجلد `/ (root)`
3. اربط النطاق المخصص `ambthari.com` من إعدادات Pages
4. الموقع يظهر على: https://ambthari.com/

لا حاجة لبناء أو خادم خلفي / الملفات ثابتة بالكامل.

## الحسابات الاجتماعية

جميع الروابط تستخدم الاسم `ambthari`:

| المنصة   | الرابط                                      |
|----------|---------------------------------------------|
| X        | https://x.com/ambthari                      |
| إنستغرام | https://www.instagram.com/ambthari          |
| تيك توك  | https://www.tiktok.com/@ambthari            |
| لينكدإن  | https://www.linkedin.com/in/ambthari        |

## التقنيات

- HTML دلالي مع دعم RTL و`lang="ar"`
- Tailwind CSS عبر CDN
- خط IBM Plex Sans Arabic
- JavaScript خفيف بدون إطار عمل
