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

بعد تغيير أصناف Tailwind أو `css/input.css`:

```bash
npm run build:css
```

ثم ارفع `css/styles.css` مع بقية الملفات.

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
