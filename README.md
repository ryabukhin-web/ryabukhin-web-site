# Ryabukhin - Developer Portfolio
[![Demo](https://img.shields.io/badge/🚀_View_Demo-8A2BE2?style=for-the-badge&logo=vercel)](https://ryabukhin-dev.ru)
[![GitHub last commit](https://img.shields.io/github/last-commit/ryabukhin-web/ryabukhin-web-site?color=FF69B4&style=for-the-badge)](https://github.com/ryabukhin-web/ryabukhin-web-site/commits/main)
[![Next.js](https://img.shields.io/badge/Next.js-16-000?style=for-the-badge&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=fff)](https://www.typescriptlang.org)

Персональный сайт-портфолио фронтенд-разработчика: стек, кейсы, блог.
Контент - Markdown-файлы (удобно вести в Obsidian), сборка - статическая (SSG), стили - SCSS Modules.

## Возможности

- **Главная** - hero, стек и экспертиза, о себе, избранные проекты, последние заметки, контакты
- **Проекты** - кейсы с задачей, стеком, ролью, результатами, галереей и ссылками на demo/repo
- **Блог** - статьи из MD с подсветкой кода, тегами, датой, временем чтения
- **Контент в Markdown** - frontmatter, валидация изображений (битые пути отсекаются)
- **SEO** - `metadata`, Open Graph, `generateStaticParams` (готовый HTML для каждой страницы)
- **Доступность** - семантика, `:focus-visible`, `prefers-reduced-motion`
- **Адаптив** — от мобильных до широких экранов

## Стек
| Слой      | Технологии                          |
| --------- | ----------------------------------- |
| Фреймворк | Next.js 16 (App Router), React 19   |
| Язык      | TypeScript (strict)                 |
| Стили     | SCSS Modules + CSS-переменные       |
| Контент   | Markdown + `gray-matter` + `remark` |
| Шрифты    | `next/font` (Merriweather, Jost)    |
| Утилиты   | `clsx`                              |
| Деплой | Vercel |

## Запуск

1. Клонировать
```bash
git clone https://github.com/ryabukhin-web/ryabukhin-web-site.git
cd ryabukhin-web-site
```

2. Установить зависимости
```bash
npm install
```

3. Запустить dev-сервер
```bash
npm run dev
```

4. Открыть [http://localhost:3000](http://localhost:3000/).

5. Сборка
```bash
npm run build   # SSG: HTML для всех страниц
npm run start   # запуск продакшн-сборки
```

## Структура

```text
.
├── content/                  # MD-контент (Obsidian-friendly)
│   ├── posts/                # статьи блога
│   └── projects/             # кейсы проектов
├── public/
│   ├── images/               # картинки (посты, проекты, обложки)
│   ├── icons/                # SVG-иконки
│   └── favicon/              # фавиконы, manifest
├── src/
│   ├── app/                  # App Router: роуты
│   │   ├── page.tsx          # главная
│   │   ├── blog/             # /blog, /blog/[slug]
│   │   └── projects/         # /projects, /projects/[slug]
│   ├── components/
│   │   ├── sections/         # секции главной (Hero, Stack, About, ...)
│   │   ├── cards/            # BlogCard, ProjectCard
│   │   ├── layout/           # Header, Footer
│   │   └── ui/               # Section, Grid, Title, Button, Badge, ...
│   ├── lib/
│   │   ├── content.ts        # чтение MD, валидация изображений
│   │   └── site.ts           # контакты, навигация, данные стека
│   └── styles/               # переменные, миксины, токены
├── next.config.ts
└── AGENTS.md                 # правила для кодинг-агентов
```

## Как добавить контент

### Новая статья блога

Создать `content/posts/my-post.md`:

```md
---
title: "Название статьи"
date: "2026-12-06"
description: "Краткое описание для карточки и SEO."
tags: ["react", "typescript"]
cover: "/images/posts/my-post.jpg"
draft: false
---

# Заголовок
Текст статьи в Markdown.
```
### Новый проект

Создать `content/projects/my-project.md`:

```md
---
title: "Название проекта"
date: "2026-12-06"
description: "Однострочное описание."
cover: "/images/projects/my-project/cover.jpg"
stack: ["React", "TypeScript", "Vite"]
role: "Frontend-разработчик"
demo: "https://example.com"
repo: "https://github.com/username/my-project"
featured: true
results:
  - "Lighthouse 98"
  - "Конверсия +12%"
gallery:
  - "/images/projects/my-project/1.jpg"
  - "/images/projects/my-project/2.jpg"
---

## Задача
...
## Что сделал
...
## Результат
...
```

`draft: true` - скрыть с сайта. Битые пути к изображениям отсекаются автоматически (`lib/content.ts`).
### Obsidian

Открыть папку `content/` как vault в Obsidian - свойства (frontmatter) редактируются визуально. Картинки клади в `public/images/...`, в тексте - `![](/images/...)` (не `![[...]]`).

## Стили

- **SCSS Modules** для компонентов (`*.module.sass`), глобальные - в `src/app/globals.scss`.
- **Токены** - CSS-переменные (`--font-heading`, `--color-accent`) в `:root`.
- **Брейкпоинты** - SASS-переменные в `src/styles/_variables.scss`.
- Шрифты - `next/font` (локальный хостинг, без layout shift).

## Скриншоты

| Главная | Проекты | Блог |
| ------- | ------- | ---- |
|         |         |      |

## Контакты

- 🌐 Сайт: [ryabukhin-dev.ru](https://ryabukhin-dev.ru/)
- ✉️ Email: ryabukhinikita@yandex.ru
- 💬 Telegram: [@RyaNikit](https://t.me/RyaNikit)
- 🐙 GitHub: [@ryabukhin-web](https://github.com/ryabukhin-web)
