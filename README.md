# MentorFlow

Навчальний сайт про IT-менторство. На головній сторінці є каталог напрямів, описи менторів, приклади відгуків та форма, яка перевіряє тестову заявку у браузері.

**Автор проєкту** — Коноваленко А. В., група ПІ-252, НУ «Чернігівська політехніка».

**Технології** — HTML5, CSS3, Bootstrap 5.3.8, JavaScript, Git. Сторінка відкривається й без інтернету завдяки локальним стилям, зображенням і шрифтам.

**Сайт** — [MentorFlow на GitHub Pages](https://konovalenkoart637-max.github.io/mentorflow/).

**Код** — [публічний репозиторій MentorFlow](https://github.com/konovalenkoart637-max/mentorflow).

## Структура проєкту

```text
mentorflow/
├── index.html
├── css/
│   ├── variables.css
│   ├── style.css
│   ├── bootstrap.min.css
│   ├── bootstrap-license.txt
│   ├── fonts.css
│   └── fonts/
│       ├── inter-cyrillic-wght-normal.woff2
│       ├── inter-latin-wght-normal.woff2
│       ├── inter-license.txt
│       ├── space-grotesk-latin-wght-normal.woff2
│       └── space-grotesk-license.txt
├── js/
│   ├── main.js
│   └── bootstrap.bundle.min.js
├── img/
│   ├── frontend.jpg
│   ├── backend.jpg
│   ├── qa.jpg
│   └── social-preview.jpg
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── README.md
├── .gitignore
└── .nojekyll
```

Розділи з каркаса ЛР1 розміщено в `index.html`. У `css/variables.css` зібрано змінні оформлення, у `css/style.css` — власні стилі, у `js/main.js` — перевірку заявки та поширення сайту.

## Локальний перегляд

Відкрийте `index.html` у браузері. Для перевірки через локальний HTTP-сервер виконайте з кореня проєкту `python -m http.server 8000` та відкрийте `http://localhost:8000/`.

## Публікація

У **Settings → Pages** джерелом публікації є **Deploy from a branch**, гілка `main`, тека `/(root)`. Зміни з `main` розгортаються після `git push`. Стан розгортання видно у вкладці **Actions**.

[Карта сайту](https://konovalenkoart637-max.github.io/mentorflow/sitemap.xml) містить публічну адресу головної сторінки. Вона збігається з canonical та Open Graph у `index.html`.

[Документація GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Google Search Console](https://support.google.com/webmasters/answer/9008080)
