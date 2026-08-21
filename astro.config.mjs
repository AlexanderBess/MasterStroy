import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

// Сайт-визитка «МастерСтрой»: страницы предрендерятся статически (SSG),
// а API-роут отправки заявки в Telegram работает как серверная функция —
// поэтому используем output: 'server' с точечным prerender=true на страницах.
// https://docs.astro.build/en/guides/on-demand-rendering/
export default defineConfig({
  site: 'https://masterstroy.ru',
  output: 'server',
  adapter: vercel(),
  integrations: [
    vue(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
