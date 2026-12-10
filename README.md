# MentorFlow

Навчальний сайт про IT-менторство. На головній сторінці є каталог напрямів, описи менторів, приклади відгуків та форма, яка перевіряє тестову заявку у браузері.

**Автор проєкту** — Коноваленко А. В., група ПІ-252, НУ «Чернігівська політехніка».

**Технології** — HTML5, CSS3, Bootstrap 5.3.8, JavaScript, Git. Сторінка відкривається й без інтернету завдяки локальним стилям, зображенням і шрифтам.

**Публічна адреса** — GitHub Pages ще не налаштовано. Перед публікацією потрібно вказати URL репозиторію та сайту.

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

1. Підставте фактичну адресу GitHub Pages із кінцевим `/` замість `https://example.invalid/mentorflow/` у `index.html`, `sitemap.xml` і `robots.txt`. Додайте посилання до цього README та збережіть зміну комітом.
2. Надішліть гілку `main` до публічного репозиторію GitHub. У **Settings → Pages** виберіть **Deploy from a branch**, гілку `main` і теку `/(root)`.
3. Після розгортання відкрийте публічну HTTPS-адресу, перевірте завантаження ресурсів та `sitemap.xml`. У Google Search Console додайте ресурс типу **URL prefix**, підтвердьте право власності, подайте sitemap та надішліть запит на індексацію головної сторінки.

[Документація GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Google Search Console](https://support.google.com/webmasters/answer/9008080)
