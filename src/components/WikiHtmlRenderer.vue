<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useLightbox } from '../composables/useLightbox.js';
import { useTheme } from '../composables/useTheme.js';
import { normalizeWikiHtml } from '../utils/wikiHtml.js';

const props = defineProps({
  html: { type: String, required: true },
  filterQuery: { type: String, default: '' },
});

const router = useRouter();
const { openImage } = useLightbox();
const { theme } = useTheme();
const containerRef = ref(null);
const normalizedHtml = computed(() => normalizeWikiHtml(props.html, theme.value));

function handleClick(e) {
  const link = e.target.closest('a');
  if (link) {
    if (link.dataset.download === 'true' || link.target === '_blank') {
      return;
    }
    const href = link.getAttribute('href') || '';
    if (href.startsWith('mailto:')) return;
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (link.dataset.wikiLink === 'true' || href.startsWith('/')) {
      e.preventDefault();
      router.push(href);
      return;
    }
  }

  const img = e.target.closest('img');
  if (img) {
    const src = img.getAttribute('src') || '';
    if (
      src.includes('/atlas/') ||
      src.includes('ogremap') ||
      src.includes('TOLUCT') ||
      src.includes('juniorchris') ||
      src.includes('stat.gif')
    ) {
      openImage(src, img.getAttribute('alt') || 'Tactics Ogre Map');
    }
  }
}

function applyFilter() {
  const el = containerRef.value;
  if (!el) return;
  const q = props.filterQuery.trim().toLowerCase();

  // Reset previous hiding
  el.querySelectorAll('[data-filter-hidden]').forEach((node) => {
    node.style.display = '';
    node.removeAttribute('data-filter-hidden');
  });

  if (!q) return;

  // Filter table rows inside large data tables (weapons, armor, items, magic, treasure)
  // or filter standalone class tables
  const classTables = el.querySelectorAll('table[data-class-name]');
  if (classTables.length > 0) {
    classTables.forEach((tbl) => {
      const text = tbl.textContent.toLowerCase();
      if (!text.includes(q)) {
        tbl.style.display = 'none';
        tbl.setAttribute('data-filter-hidden', 'true');
      }
    });
    return;
  }

  el.querySelectorAll('table.wiki-table').forEach((tbl) => {
    const rows = Array.from(tbl.querySelectorAll(':scope > tbody > tr, :scope > tr'));
    if (rows.length <= 2) return;
    let visibleCount = 0;
    rows.forEach((row, idx) => {
      // Keep header rows
      if (idx === 0 && row.querySelectorAll('th').length > 0) return;
      const hasNestedTable = row.querySelector('table');
      if (hasNestedTable) return;
      const text = row.textContent.toLowerCase();
      if (!text.includes(q)) {
        row.style.display = 'none';
        row.setAttribute('data-filter-hidden', 'true');
      } else {
        visibleCount++;
      }
    });
  });
}

watch(normalizedHtml, async () => {
  await nextTick();
  applyFilter();
});

watch(() => props.filterQuery, () => {
  applyFilter();
});

onMounted(() => {
  applyFilter();
});
</script>

<template>
  <div
    ref="containerRef"
    class="wiki-content"
    @click="handleClick"
    v-html="normalizedHtml"
  />
</template>
