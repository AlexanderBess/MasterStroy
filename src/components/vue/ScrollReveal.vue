<script setup lang="ts">
// Глобальный "невидимый" остров: находит на странице все элементы с [data-reveal]
// и через IntersectionObserver добавляет класс .is-visible, когда они попадают в вьюпорт.
// Один остров на всю страницу вместо обёртки каждой секции во Vue — так эффективнее.
import { onMounted, onBeforeUnmount } from 'vue';

let observer: IntersectionObserver | null = null;
let mutationObserver: MutationObserver | null = null;

function revealImmediately(el: HTMLElement) {
  el.classList.add('is-visible');
}

function observeElement(el: HTMLElement) {
  if (el.dataset.revealBound) return;
  el.dataset.revealBound = '1';

  if (!observer) {
    revealImmediately(el);
    return;
  }

  observer.observe(el);
}

onMounted(() => {
  const supportsIO = typeof IntersectionObserver !== 'undefined';

  if (supportsIO) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay ?? '0';
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add('is-visible');
            observer?.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -80px 0px' }
    );
  }

  // Элементы, уже присутствующие в статической разметке Astro на момент гидратации
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(observeElement);

  // Островам Vue (например, лайтбоксу портфолио с client:visible) свойственно
  // гидрироваться и рендерить свои [data-reveal]-элементы позже — следим за DOM,
  // чтобы не пропустить их и не оставить навсегда невидимыми.
  mutationObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        if (node.matches('[data-reveal]')) observeElement(node);
        node.querySelectorAll?.('[data-reveal]').forEach((el) => observeElement(el as HTMLElement));
      });
    }
  });
  mutationObserver.observe(document.body, { childList: true, subtree: true });
});

onBeforeUnmount(() => {
  observer?.disconnect();
  mutationObserver?.disconnect();
});
</script>

<template>
  <!-- Компонент не рендерит DOM, только следит за появлением секций при скролле -->
</template>
