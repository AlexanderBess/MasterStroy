<script setup lang="ts">
// Простой лайтбокс для портфолио: клик по превью открывает полноразмерное фото,
// навигация стрелками/клавиатурой, закрытие по клику на фон или Esc.
import { ref, onBeforeUnmount } from 'vue';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

const props = defineProps<{
  items: PortfolioItem[];
}>();

const activeIndex = ref<number | null>(null);

function open(index: number) {
  activeIndex.value = index;
  document.body.style.overflow = 'hidden';
  window.addEventListener('keydown', onKeydown);
}

function close() {
  activeIndex.value = null;
  document.body.style.overflow = '';
  window.removeEventListener('keydown', onKeydown);
}

function next() {
  if (activeIndex.value === null) return;
  activeIndex.value = (activeIndex.value + 1) % props.items.length;
}

function prev() {
  if (activeIndex.value === null) return;
  activeIndex.value = (activeIndex.value - 1 + props.items.length) % props.items.length;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') prev();
}

onBeforeUnmount(() => {
  document.body.style.overflow = '';
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div class="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
    <button
      v-for="(item, index) in items"
      :key="item.id"
      type="button"
      class="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/5 text-left"
      :data-reveal="'up'"
      :data-reveal-delay="(index % 3) * 100"
      @click="open(index)"
    >
      <img
        :src="item.image"
        :alt="item.title"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
      <div class="absolute inset-x-0 bottom-0 p-4">
        <p class="text-xs font-medium uppercase tracking-wide text-accent">{{ item.category }}</p>
        <p class="text-sm font-semibold text-white">{{ item.title }}</p>
      </div>
    </button>
  </div>

  <Transition
    enter-active-class="transition-opacity duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-200"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="activeIndex !== null"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      @click.self="close"
    >
      <button
        type="button"
        class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        aria-label="Закрыть"
        @click="close"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5">
          <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>

      <button
        type="button"
        class="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
        aria-label="Предыдущее фото"
        @click.stop="prev"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6 rotate-180">
          <path stroke-linecap="round" stroke-linejoin="round" d="m9 6 6 6-6 6" />
        </svg>
      </button>

      <button
        type="button"
        class="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
        aria-label="Следующее фото"
        @click.stop="next"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="m9 6 6 6-6 6" />
        </svg>
      </button>

      <figure v-if="activeIndex !== null" class="max-h-[85vh] max-w-3xl">
        <img
          :src="items[activeIndex].image"
          :alt="items[activeIndex].title"
          class="max-h-[75vh] w-full rounded-lg object-contain"
        />
        <figcaption class="mt-3 text-center text-white/90">
          <span class="text-accent">{{ items[activeIndex].category }}</span> — {{ items[activeIndex].title }}
        </figcaption>
      </figure>
    </div>
  </Transition>
</template>
