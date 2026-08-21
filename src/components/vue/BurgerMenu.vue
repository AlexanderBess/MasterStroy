<script setup lang="ts">
// Мобильное бургер-меню: открытие/закрытие, блокировка скролла body, закрытие по Esc и по клику на ссылку.
import { ref, watch, onBeforeUnmount } from 'vue';

interface NavLink {
  href: string;
  label: string;
}

defineProps<{
  links: NavLink[];
  phone: string;
  phoneHref: string;
}>();

const isOpen = ref(false);

function toggle() {
  isOpen.value = !isOpen.value;
}

function close() {
  isOpen.value = false;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close();
}

watch(isOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) {
    window.addEventListener('keydown', onKeydown);
  } else {
    window.removeEventListener('keydown', onKeydown);
  }
});

onBeforeUnmount(() => {
  document.body.style.overflow = '';
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div class="md:hidden">
    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition-colors hover:border-accent/60"
      :aria-expanded="isOpen"
      aria-label="Открыть меню"
      @click="toggle"
    >
      <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6">
        <path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6">
        <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>

    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 top-16 z-40 bg-bg/98 backdrop-blur-sm"
        @click.self="close"
      >
        <Transition
          appear
          enter-active-class="transition-all duration-300"
          enter-from-class="opacity-0 -translate-y-4"
          enter-to-class="opacity-100 translate-y-0"
        >
          <nav class="flex flex-col gap-1 px-6 py-8">
            <a
              v-for="link in links"
              :key="link.href"
              :href="link.href"
              class="border-b border-white/5 py-4 text-lg font-medium text-white transition-colors hover:text-accent"
              @click="close"
            >
              {{ link.label }}
            </a>

            <a
              :href="phoneHref"
              class="mt-6 flex items-center gap-2 text-lg font-semibold text-accent"
              @click="close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 5c0 8.3 6.7 15 15 15l3-3.5-5-3-2 2c-2.5-1.2-4.5-3.2-5.7-5.7l2-2-3-5L5 4Z" />
              </svg>
              {{ phone }}
            </a>

            <a
              href="#contacts"
              class="btn-primary mt-6 w-full"
              @click="close"
            >
              Заказать звонок
            </a>
          </nav>
        </Transition>
      </div>
    </Transition>
  </div>
</template>
