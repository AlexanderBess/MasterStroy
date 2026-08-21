# МастерСтрой — сайт-визитка

Одностраничный лендинг строительной компании «МастерСтрой» (Новосибирск).
Astro (SSG) + Vue 3 (островная архитектура) + Tailwind CSS. Тёмная тема, плавные
анимации, форма заявки с отправкой в Telegram.

## Структура проекта

```
masterstroy/
├── .env.example              # шаблон переменных окружения (Telegram)
├── astro.config.mjs          # output: 'server' + адаптер Vercel, интеграции Vue/Tailwind
├── tailwind.config.mjs       # тёмная палитра, шрифт Inter, keyframes анимаций
├── tsconfig.json
├── public/
│   ├── favicon.svg
│   ├── og-image.svg          # заглушка OG-картинки — заменить на реальную 1200×630
│   ├── robots.txt
│   └── images/portfolio/*.svg  # заглушки фото портфолио — заменить на реальные
└── src/
    ├── env.d.ts               # типы для import.meta.env
    ├── styles/global.css      # Tailwind + утилиты для scroll-reveal анимаций
    ├── layouts/
    │   └── Layout.astro       # <head>: SEO, OG, Twitter Cards, JSON-LD
    ├── data/                  # контент секций (услуги, шаги, портфолио, отзывы...)
    │   ├── site.ts            # ⚠️ контакты компании — заменить перед публикацией
    │   ├── services.ts
    │   ├── steps.ts
    │   ├── portfolio.ts
    │   ├── reviews.ts
    │   └── advantages.ts
    ├── components/
    │   ├── Header.astro       # фиксированный хедер + бургер-меню (Vue)
    │   ├── Hero.astro         # заголовок с fade-in-up анимацией при загрузке
    │   ├── Services.astro     # карточки услуг (hover: scale + shadow)
    │   ├── HowWeWork.astro    # 3 шага, scroll-reveal слева/справа
    │   ├── Portfolio.astro    # сетка фото + лайтбокс (Vue)
    │   ├── Reviews.astro      # отзывы, горизонтальный скролл на мобильных
    │   ├── Advantages.astro   # 4 преимущества, scroll-reveal
    │   ├── ContactFormSection.astro  # секция с формой заявки (Vue)
    │   ├── Footer.astro
    │   ├── Icon.astro         # inline SVG-иконки без внешних библиотек
    │   └── vue/
    │       ├── BurgerMenu.vue     # мобильное меню
    │       ├── ContactForm.vue    # валидация + отправка заявки
    │       ├── Lightbox.vue       # лайтбокс портфолио
    │       └── ScrollReveal.vue   # глобальный IntersectionObserver для scroll-анимаций
    └── pages/
        ├── index.astro         # главная (prerender = true, статика)
        ├── privacy.astro       # политика конфиденциальности (prerender = true)
        └── api/
            └── send-lead.ts    # серверный роут: пересылка заявки в Telegram (prerender = false)
```

## Как это работает: SSG + один серверный роут

Astro настроен с `output: 'server'` (`astro.config.mjs`), но каждая страница
помечена `export const prerender = true` — то есть весь сайт по-прежнему
собирается в статический HTML на этапе билда. Исключение — `src/pages/api/send-lead.ts`:
у него `prerender = false`, поэтому он остаётся серверной функцией и может
безопасно обращаться к секретному Telegram-токену во время запроса. Это
стандартный паттерн Astro для «статики + одна форма» без отдельного бэкенда.

## Установка и запуск

1. Установите зависимости:

```bash
npm install
```

2. Скопируйте `.env.example` в `.env` и заполните переменные:

```bash
cp .env.example .env
```

```
TELEGRAM_BOT_TOKEN=123456789:AAExampleTokenReplaceMe
TELEGRAM_CHAT_ID=123456789
```

Как получить эти значения:
- Создайте бота через [@BotFather](https://t.me/BotFather), скопируйте выданный токен.
- Узнайте `chat_id` — например, напишите боту любое сообщение и откройте
  `https://api.telegram.org/bot<ТОКЕН>/getUpdates`, либо используйте [@userinfobot](https://t.me/userinfobot)
  (для отправки в канал/группу — добавьте туда бота администратором).

3. Запустите дев-сервер:

```bash
npm run dev
```

Сайт откроется на `http://localhost:4321`.

4. Соберите продакшен-билд:

```bash
npm run build
npm run preview
```

## Замена заглушек перед публикацией

Перед деплоем обязательно замените:

- **Контакты** — [src/data/site.ts](src/data/site.ts): телефон, email, VK, WhatsApp.
- **Фото портфолио** — `public/images/portfolio/*.svg` → реальные фотографии (jpg/webp),
  и переключите `<img>` в [Lightbox.vue](src/components/vue/Lightbox.vue) на компонент
  [`<Image />`](https://docs.astro.build/en/guides/images/) из `astro:assets` для
  автоматической оптимизации.
- **OG-картинка** — `public/og-image.svg` → реальный баннер 1200×630 (jpg/png,
  SVG поддерживается не всеми соцсетями).
- **Отзывы** — [src/data/reviews.ts](src/data/reviews.ts).
- **Домен** — `site` в [astro.config.mjs](astro.config.mjs) (используется для канонических
  ссылок, OG и JSON-LD).

## Деплой

### Vercel (по умолчанию)

Проект уже настроен на `@astrojs/vercel`. Просто подключите репозиторий в Vercel
и добавьте переменные окружения `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` в
настройках проекта (Settings → Environment Variables).

### Netlify

Замените адаптер:

```bash
npm install @astrojs/netlify
npm uninstall @astrojs/vercel
```

```js
// astro.config.mjs
import netlify from '@astrojs/netlify';
// ...
adapter: netlify(),
```

Переменные окружения добавляются в Site settings → Environment variables.

## SEO и микроразметка

Все мета-теги, Open Graph, Twitter Cards и JSON-LD собираются в
[Layout.astro](src/layouts/Layout.astro). На главной странице генерируются три
блока JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "МастерСтрой",
  "founder": { "@type": "Person", "name": "Александр Балыкин" },
  "address": { "@type": "PostalAddress", "addressLocality": "Новосибирск", "addressCountry": "RU" },
  "telephone": "+7 999 999-99-99",
  "areaServed": "Новосибирск"
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    { "@type": "Service", "position": 1, "name": "Электромонтаж", "provider": { "@type": "LocalBusiness", "name": "МастерСтрой" } }
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "МастерСтрой",
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "5" }
}
```

## Vue-острова (островная архитектура)

Интерактивные части рендерятся как отдельные Vue-острова с директивами гидратации:

| Компонент | Файл | Гидратация | Зачем |
|---|---|---|---|
| Бургер-меню | `src/components/vue/BurgerMenu.vue` | `client:load` | нужно сразу на мобильных |
| Форма заявки | `src/components/vue/ContactForm.vue` | `client:load` | ключевое действие на странице |
| Лайтбокс портфолио | `src/components/vue/Lightbox.vue` | `client:visible` | секция ниже экрана, гидратируется когда доскроллили |
| Scroll-reveal | `src/components/vue/ScrollReveal.vue` | `client:load` | один глобальный `IntersectionObserver` на всю страницу вместо обёртки каждой секции |

Форма (`ContactForm.vue`) валидирует имя и телефон на клиенте, шлёт `POST /api/send-lead`
и показывает уведомление об успехе/ошибке. Серверный роут `src/pages/api/send-lead.ts`
дополнительно валидирует данные, экранирует HTML и пересылает сообщение в Telegram
через Bot API (`sendMessage`), используя секреты из `.env`.

## Стек

- [Astro](https://astro.build) — SSG
- [Vue 3](https://vuejs.org) через `@astrojs/vue` — интерактивные острова
- [Tailwind CSS](https://tailwindcss.com) через `@astrojs/tailwind`
- [@astrojs/vercel](https://docs.astro.build/en/guides/integrations-guide/vercel/) — адаптер для серверного роута формы
