# MentorFlow

Статичний навчальний сайт про IT-менторство для варіанта А. На головній сторінці є каталог напрямів, описи менторів, приклади відгуків та форма, яка перевіряє тестову заявку у браузері.

**Автор проєкту.** Коноваленко А. В., група ПІ-252, НУ «Чернігівська політехніка».

**Технології.** HTML5, CSS3, Bootstrap 5.3.8, JavaScript і Git. Стилі, шрифти й зображення зберігаються в проєкті.

**Опублікований сайт.** [MentorFlow на GitHub Pages](https://konovalenkoart637-max.github.io/mentorflow/).

**Код.** [Публічний репозиторій MentorFlow](https://github.com/konovalenkoart637-max/mentorflow).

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

Розділи з карти сайту розміщено у `index.html`. Файл `css/variables.css` містить змінні оформлення, `css/style.css` містить власні стилі, а `js/main.js` перевіряє заявку та дає змогу поділитися посиланням на сайт.

## Локальний перегляд

Відкрийте `index.html` у браузері. Для перевірки через локальний HTTP-сервер виконайте з кореня проєкту `python -m http.server 8000` та відкрийте `http://localhost:8000/`.

## Публікація

У **Settings → Pages** джерелом публікації є **Deploy from a branch**, гілка `main`, тека `/(root)`. GitHub Pages публікує файли з кореня проєкту після `git push`.

[Карта сайту](https://konovalenkoart637-max.github.io/mentorflow/sitemap.xml) містить публічну адресу головної сторінки. Вона збігається з canonical та Open Graph у `index.html`.

[Документація GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Google Search Console](https://support.google.com/webmasters/answer/9008080)
