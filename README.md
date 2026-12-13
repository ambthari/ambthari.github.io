# عبدالملك الثاري / ambthari.com

موقع شخصي عربي ثابت (static) / جاهز لـ GitHub Pages بدون خادم أو بناء على GitHub.

## مهم لـ GitHub Pages

GitHub Pages يخدم ملفات ثابتة فقط. لذلك:

- لا يوجد backend
- لا يوجد build على GitHub Actions مطلوب
- ملف `css/styles.css` **مُبنى مسبقاً ومرفوع في المستودع**
- `.nojekyll` يعطّل معالجة Jekyll

ما يُنشر هو الملفات كما هي: HTML + CSS + JS + صور.

## البنية

```
├── index.html          # نقطة الدخول
├── .nojekyll           # مطلوب لصفحات static على Pages
├── CNAME               # ambthari.com
├── css/
│   ├── input.css       # المصدر (للتطوير المحلي فقط)
│   └── styles.css      # الملف النهائي الذي يقرأه الموقع
├── js/main.js
├── images/
└── package.json        # للتطوير المحلي فقط (بناء CSS)
```

## التطوير المحلي

```bash
npm install
npm run watch:css
npx serve .
```

قبل كل نشر:

```bash
npm run build
```

هذا يحدّث:
- `js/version.js` (رقم الإصدار + commit)
- `css/styles.css`

ثم ارفع الملفات. في تذييل الموقع يظهر مثلاً: `v1.1.0+a1b2c3d`

للتحقق من النسخة الحية: انظر التذييل، أو في المصدر `<meta name="site-version">`، أو في الكونسول:
`window.__SITE_VERSION__`

## النشر

1. من إعدادات المستودع → **Pages** → Deploy from branch → `main` / `/ (root)`
2. Custom domain: `ambthari.com` + **Enforce HTTPS**
3. `git push origin main`

الموقع: https://ambthari.com

## الحسابات الاجتماعية

| المنصة   | الرابط                             |
|----------|-------------------------------------|
| X        | https://x.com/ambthari              |
| إنستغرام | https://www.instagram.com/ambthari  |
| تيك توك  | https://www.tiktok.com/@ambthari    |
| لينكدإن  | https://www.linkedin.com/in/ambthari|
