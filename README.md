# MentorFlow

Навчальний сайт про IT-менторство. На головній сторінці є шість карток, пошук, лічильник вибраних напрямів, відгуки та демонстраційна форма.

**Автор проєкту** — Коноваленко А. В., група ПІ-252, НУ «Чернігівська політехніка».

**Технології** — React, Vite, Bootstrap 5.3.8, HTML, CSS, JavaScript і GitHub Actions.

**Сайт** — [MentorFlow на GitHub Pages](https://konovalenkoart637-max.github.io/mentorflow/).

## Структура проєкту

```text
mentorflow/
├── index.html
├── src/
│   ├── app.jsx
│   ├── components/
│   ├── data/products.js
│   ├── main.jsx
│   ├── entry-server.jsx
│   └── style.css
├── public/
│   ├── css/
│   ├── img/
│   ├── js/
│   └── favicon.ico
├── robots.txt
├── sitemap.xml
├── scripts/prerender.mjs
├── .github/workflows/pages.yml
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

Кореневий `index.html` містить метадані та точку входу. `app.jsx` об’єднує розділи сторінки, а дані шести напрямів зберігаються в `src/data/products.js`. Під час збірки кореневі `sitemap.xml` і `robots.txt` копіюються в `dist`.

## Запуск

У кореневій теці проєкту виконайте `npm ci`, а потім `npm run dev`. Для перевірки збірки виконайте `npm run build` і `npm run preview`.

## Публікація

У **Settings → Pages** джерелом публікації є **GitHub Actions**. Після `git push` до `main` Vite збирає проєкт із базовим шляхом `/mentorflow/`. Сценарій публікує вміст `dist`, а згенерований HTML уже містить розмітку головної сторінки.

[Карта сайту](https://konovalenkoart637-max.github.io/mentorflow/sitemap.xml).
