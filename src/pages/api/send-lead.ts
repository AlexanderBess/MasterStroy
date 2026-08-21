import type { APIRoute } from 'astro';

// Серверный роут: не пререндерится в статику, выполняется on-demand (Vercel/Netlify function).
export const prerender = false;

const PHONE_RE = /^[+]?[\d\s()-]{10,18}$/;
const MAX_LENGTH = 1000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export const POST: APIRoute = async ({ request }) => {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'invalid_json' }), { status: 400 });
  }

  const { name, phone, message } = (body ?? {}) as Record<string, unknown>;

  if (
    typeof name !== 'string' ||
    typeof phone !== 'string' ||
    name.trim().length < 2 ||
    name.length > MAX_LENGTH ||
    !PHONE_RE.test(phone.trim()) ||
    (typeof message === 'string' && message.length > MAX_LENGTH)
  ) {
    return new Response(JSON.stringify({ ok: false, error: 'validation_failed' }), { status: 400 });
  }

  const token = import.meta.env.TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not configured');
    return new Response(JSON.stringify({ ok: false, error: 'server_not_configured' }), { status: 500 });
  }

  const text = [
    '🔨 <b>Новая заявка с сайта МастерСтрой</b>',
    `<b>Имя:</b> ${escapeHtml(name.trim())}`,
    `<b>Телефон:</b> ${escapeHtml(phone.trim())}`,
    typeof message === 'string' && message.trim() ? `<b>Комментарий:</b> ${escapeHtml(message.trim())}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const telegramRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    });

    if (!telegramRes.ok) {
      const errBody = await telegramRes.text();
      console.error('Telegram API error:', errBody);
      return new Response(JSON.stringify({ ok: false, error: 'telegram_error' }), { status: 502 });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Failed to reach Telegram API:', error);
    return new Response(JSON.stringify({ ok: false, error: 'network_error' }), { status: 502 });
  }
};
