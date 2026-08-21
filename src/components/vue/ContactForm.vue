<script setup lang="ts">
// Форма заявки: клиентская валидация (имя и телефон обязательны), отправка
// на серверный API-роут /api/send-lead, который пересылает заявку в Telegram.
import { reactive, ref } from 'vue';

interface FormState {
  name: string;
  phone: string;
  message: string;
  /** honeypot-поле против простых ботов, реальным пользователям не видно */
  website: string;
}

const form = reactive<FormState>({
  name: '',
  phone: '',
  message: '',
  website: '',
});

const errors = reactive<{ name?: string; phone?: string }>({});
const status = ref<'idle' | 'submitting' | 'success' | 'error'>('idle');

// Простая маска: разрешаем цифры, +, пробелы, скобки и дефис
const PHONE_RE = /^[+]?[\d\s()-]{10,18}$/;

function validate(): boolean {
  errors.name = form.name.trim().length < 2 ? 'Укажите, как к вам обращаться' : undefined;
  errors.phone = !PHONE_RE.test(form.phone.trim()) ? 'Введите корректный номер телефона' : undefined;
  return !errors.name && !errors.phone;
}

async function onSubmit() {
  if (form.website) return; // honeypot сработал — молча игнорируем
  if (!validate()) return;

  status.value = 'submitting';

  try {
    const res = await fetch('/api/send-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      }),
    });

    if (!res.ok) throw new Error('request failed');

    status.value = 'success';
    form.name = '';
    form.phone = '';
    form.message = '';
  } catch (e) {
    status.value = 'error';
  }
}

function resetStatus() {
  if (status.value === 'success' || status.value === 'error') {
    status.value = 'idle';
  }
}
</script>

<template>
  <form v-if="status !== 'success'" novalidate class="space-y-5" @submit.prevent="onSubmit">
    <div>
      <label for="name" class="mb-1.5 block text-sm font-medium text-white/90">Имя *</label>
      <input
        id="name"
        v-model="form.name"
        type="text"
        name="name"
        autocomplete="name"
        placeholder="Как к вам обращаться"
        class="w-full rounded-lg border bg-white/5 px-4 py-3 text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/60"
        :class="errors.name ? 'border-red-500/70' : 'border-white/10'"
        @input="resetStatus"
      />
      <p v-if="errors.name" class="mt-1 text-sm text-red-400">{{ errors.name }}</p>
    </div>

    <div>
      <label for="phone" class="mb-1.5 block text-sm font-medium text-white/90">Телефон *</label>
      <input
        id="phone"
        v-model="form.phone"
        type="tel"
        name="phone"
        autocomplete="tel"
        placeholder="+7 (999) 999-99-99"
        class="w-full rounded-lg border bg-white/5 px-4 py-3 text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/60"
        :class="errors.phone ? 'border-red-500/70' : 'border-white/10'"
        @input="resetStatus"
      />
      <p v-if="errors.phone" class="mt-1 text-sm text-red-400">{{ errors.phone }}</p>
    </div>

    <div>
      <label for="message" class="mb-1.5 block text-sm font-medium text-white/90">Комментарий</label>
      <textarea
        id="message"
        v-model="form.message"
        name="message"
        rows="4"
        placeholder="Кратко опишите задачу (необязательно)"
        class="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/60"
      />
    </div>

    <!-- honeypot: скрыт от людей, но виден ботам-автозаполнителям -->
    <input
      v-model="form.website"
      type="text"
      name="website"
      tabindex="-1"
      autocomplete="off"
      class="absolute left-[-9999px] h-0 w-0 opacity-0"
      aria-hidden="true"
    />

    <button type="submit" class="btn-primary w-full" :disabled="status === 'submitting'">
      <span v-if="status === 'submitting'">Отправляем…</span>
      <span v-else>Получить смету</span>
    </button>

    <p v-if="status === 'error'" class="text-sm text-red-400">
      Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам напрямую.
    </p>

    <p class="text-xs text-muted">
      Нажимая на кнопку, вы соглашаетесь с
      <a href="/privacy" class="underline decoration-white/30 underline-offset-2 hover:text-accent">политикой конфиденциальности</a>.
    </p>
  </form>

  <div v-else class="flex flex-col items-center gap-4 py-6 text-center animate-fade-in">
    <div class="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-8 w-8">
        <circle cx="12" cy="12" r="9" />
        <path stroke-linecap="round" stroke-linejoin="round" d="m8.5 12.5 2.5 2.5 4.5-5" />
      </svg>
    </div>
    <h3 class="text-xl font-bold text-white">Заявка отправлена!</h3>
    <p class="max-w-xs text-muted">Спасибо! Мы свяжемся с вами в ближайшее рабочее время.</p>
    <button type="button" class="btn-secondary" @click="status = 'idle'">Отправить ещё одну заявку</button>
  </div>
</template>
