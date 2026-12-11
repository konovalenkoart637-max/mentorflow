# MentorFlow

Навчальний сайт про IT-менторство. На головній сторінці є каталог напрямів, описи менторів, приклади відгуків та форма, яка перевіряє тестову заявку у браузері.

**Автор проєкту** — Коноваленко А. В., група ПІ-252, НУ «Чернігівська політехніка».

**Технології** — HTML5, CSS3, Bootstrap 5.3.8, JavaScript, Git. Сторінка відкривається й без інтернету завдяки локальним стилям, зображенням і шрифтам.

**Сайт** — [MentorFlow на GitHub Pages](https://konovalenkoart637-max.github.io/mentorflow/).

**Код** — [публічний репозиторій MentorFlow](https://github.com/konovalenkoart637-max/mentorflow).

## Структура проєкту

```text
mentorflow/
├── index.html       # головна сторінка
├── favicon.png
├── css/             # Bootstrap, шрифти та власні стилі
├── fonts/           # локальні файли WOFF2
├── images/          # зображення каталогу та прев’ю для поширення
├── js/              # Bootstrap і поведінка форми та кнопки поширення
├── licenses/        # ліцензії Bootstrap і шрифтів
├── robots.txt
├── sitemap.xml
├── .gitignore
├── .nojekyll
└── README.md
```

## Локальний перегляд

Відкрийте `index.html` у браузері. Для перевірки через локальний HTTP-сервер виконайте з кореня проєкту `python -m http.server 8000` та відкрийте `http://localhost:8000/`.

## Публікація

У **Settings → Pages** джерелом публікації є **Deploy from a branch**, гілка `main`, тека `/(root)`. Зміни з `main` розгортаються після `git push`. Стан розгортання видно у вкладці **Actions**.

[Карта сайту](https://konovalenkoart637-max.github.io/mentorflow/sitemap.xml) містить публічну адресу головної сторінки. Вона збігається з canonical та Open Graph у `index.html`.

[Документація GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Google Search Console](https://support.google.com/webmasters/answer/9008080)
