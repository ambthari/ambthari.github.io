# عبدالملك الثاري / ambthari.com

موقع شخصي عربي بسيط واحترافي، جاهز للنشر على GitHub Pages.

## البنية

```
├── index.html              # الصفحة الرئيسية (نقطة الدخول)
├── css/input.css           # مصدر Tailwind + الأنماط المخصصة
├── css/styles.css          # CSS المُبنى (يُرفع مع الموقع)
├── js/main.js
├── images/
├── package.json
└── README.md
```

## التشغيل محلياً

```bash
npm install
npm run watch:css   # أثناء التطوير
npx serve .
```

بعد تعديل الأصناف في HTML أو `css/input.css`:

```bash
npm run build:css
```

## النشر على GitHub Pages

1. شغّل `npm run build:css` ثم ادفع المستودع (يتضمن `css/styles.css`)
2. من إعدادات المستودع → **Pages** → المصدر: فرع `main` / المجلد `/ (root)`
3. اربط النطاق المخصص `ambthari.com` من إعدادات Pages
4. الموقع يظهر على: https://ambthari.com/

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
- Tailwind CSS (CLI / ملف ثابت مُبنى)
- خط IBM Plex Sans Arabic
- JavaScript خفيف بدون إطار عمل
