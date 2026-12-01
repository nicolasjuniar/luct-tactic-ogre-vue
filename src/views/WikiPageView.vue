<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { Filter, List, ArrowLeft, ArrowRight, ChevronRight, Home } from 'lucide-vue-next';
import { loadWikiPage } from '../utils/pageLoader.js';
import WikiHtmlRenderer from '../components/WikiHtmlRenderer.vue';

const props = defineProps({
  slug: { type: String, required: true },
});

const route = useRoute();
const page = ref(null);
const loading = ref(true);
const filterQuery = ref('');
const mobileTocOpen = ref(false);

const FILTERABLE_SLUGS = new Set([
  'basic', 'fbasic', 'advanced', 'fadvanced', 'special', 'dragon', 'beast', 'restricted', 'misc',
  'weapon', 'armor', 'item', 'magic', 'ability',
  'walsta', 'gargastan', 'bacrum', 'unknown', 'hell', 'eden',
  'ogreshark', 'par',
]);

const SEQUENCE_GROUPS = [
  {
    name: 'The Academy',
    routes: [
      { to: '/academy', label: 'Academy Hub' },
      { to: '/academy/basic', label: 'Basic Male' },
      { to: '/academy/fbasic', label: 'Basic Female' },
      { to: '/academy/advanced', label: 'Advanced Male' },
      { to: '/academy/fadvanced', label: 'Advanced Female' },
      { to: '/academy/special', label: 'Special' },
      { to: '/academy/dragon', label: 'Dragons' },
      { to: '/academy/beast', label: 'Beasts' },
      { to: '/academy/restricted', label: 'Restricted' },
      { to: '/academy/misc', label: 'Miscellaneous' },
    ],
  },
  {
    name: 'Walkthrough & Treasure',
    routes: [
      { to: '/valeria', label: 'Valeria Hub' },
      { to: '/walkthrough/one', label: 'Chapter 1' },
      { to: '/walkthrough/twoc', label: 'Ch. 2 Chaos' },
      { to: '/walkthrough/twol', label: 'Ch. 2 Law' },
      { to: '/walkthrough/threec', label: 'Ch. 3 Chaos' },
      { to: '/walkthrough/threen', label: 'Ch. 3 Neutral' },
      { to: '/walkthrough/threel', label: 'Ch. 3 Law' },
      { to: '/walkthrough/four', label: 'Chapter 4' },
      { to: '/walkthrough/hell', label: 'Hell Gate' },
      { to: '/walkthrough/eden', label: 'Eden' },
      { to: '/treasure/walsta', label: 'Walsta Treasure' },
      { to: '/treasure/gargastan', label: 'Gargastan Treasure' },
      { to: '/treasure/bacrum', label: 'Bacrum Treasure' },
      { to: '/treasure/unknown', label: 'Unknown Territories' },
    ],
  },
  {
    name: 'Arsenal & Magic',
    routes: [
      { to: '/weapons', label: 'Weapons' },
      { to: '/armor', label: 'Armor' },
      { to: '/items', label: 'Items' },
      { to: '/magic', label: 'Magic' },
      { to: '/abilities', label: 'Abilities' },
    ],
  },
];

const sequenceNeighbors = computed(() => {
  for (const grp of SEQUENCE_GROUPS) {
    const idx = grp.routes.findIndex((r) => r.to === route.path);
    if (idx !== -1) {
      return {
        prev: idx > 0 ? grp.routes[idx - 1] : null,
        next: idx < grp.routes.length - 1 ? grp.routes[idx + 1] : null,
      };
    }
  }
  return { prev: null, next: null };
});

const showFilter = computed(() => FILTERABLE_SLUGS.has(props.slug));

async function fetchPage() {
  loading.value = true;
  filterQuery.value = '';
  mobileTocOpen.value = false;
  page.value = await loadWikiPage(props.slug);
  loading.value = false;
}

function scrollToId(id) {
  mobileTocOpen.value = false;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

watch(() => props.slug, fetchPage, { immediate: true });
</script>

<template>
  <div v-if="loading" class="space-y-4 py-10">
    <div class="h-8 w-64 animate-pulse rounded-lg bg-slate-800" />
    <div class="h-48 w-full animate-pulse rounded-2xl bg-slate-800/60" />
    <div class="h-64 w-full animate-pulse rounded-2xl bg-slate-800/40" />
  </div>

  <div v-else-if="page" class="flex flex-col xl:flex-row gap-8 pb-16">
    <!-- Main Article Column -->
    <article class="min-w-0 flex-1 space-y-6">
      <!-- Breadcrumb & Header -->
      <header class="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#111724] to-[#0b0f17] p-5 sm:p-7">
        <div class="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3">
          <RouterLink to="/" class="inline-flex items-center gap-1 hover:text-amber-300">
            <Home class="h-3.5 w-3.5" />
            <span>Home</span>
          </RouterLink>
          <ChevronRight class="h-3.5 w-3.5 text-slate-600" />
          <span class="text-slate-300">{{ page.category }}</span>
          <ChevronRight class="h-3.5 w-3.5 text-slate-600" />
          <span class="text-amber-300 font-medium">{{ page.title }}</span>
        </div>

        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 class="font-display text-2xl sm:text-4xl font-bold text-white">{{ page.title }}</h1>
            <p class="mt-1 text-xs text-slate-400">
              {{ page.group }} · Source archive: <code class="text-slate-300">{{ page.sourceFile }}</code>
            </p>
          </div>

          <div v-if="showFilter" class="relative w-full sm:w-64">
            <Filter class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              v-model="filterQuery"
              type="text"
              placeholder="Filter entries on this page..."
              class="w-full rounded-xl border border-slate-700 bg-slate-900/90 py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400/60 focus:outline-none"
            />
          </div>
        </div>

        <!-- Mobile TOC Dropdown -->
        <div v-if="page.toc?.length" class="mt-4 xl:hidden">
          <button
            @click="mobileTocOpen = !mobileTocOpen"
            class="flex w-full items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-200"
          >
            <span class="inline-flex items-center gap-2">
              <List class="h-4 w-4 text-amber-400" />
              On This Page ({{ page.toc.length }} sections)
            </span>
            <span>{{ mobileTocOpen ? 'Hide' : 'Show' }}</span>
          </button>
          <div
            v-if="mobileTocOpen"
            class="mt-2 max-h-60 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/90 p-2 grid grid-cols-1 sm:grid-cols-2 gap-1"
          >
            <button
              v-for="item in page.toc"
              :key="item.id"
              @click="scrollToId(item.id)"
              class="truncate rounded-lg px-2.5 py-1.5 text-left text-xs text-slate-300 hover:bg-amber-500/15 hover:text-amber-300"
            >
              {{ item.label }}
            </button>
          </div>
        </div>
      </header>

      <!-- Page Body -->
      <div class="rounded-2xl border border-slate-800/80 bg-[#0d121c]/90 p-4 sm:p-7 shadow-xl">
        <WikiHtmlRenderer :html="page.contentHtml" :filter-query="filterQuery" />
      </div>

      <!-- Prev / Next Navigation -->
      <footer
        v-if="sequenceNeighbors.prev || sequenceNeighbors.next"
        class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2"
      >
        <RouterLink
          v-if="sequenceNeighbors.prev"
          :to="sequenceNeighbors.prev.to"
          class="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0e131e] px-4 py-3 text-sm text-slate-300 hover:border-amber-500/40 hover:text-white transition"
        >
          <ArrowLeft class="h-4 w-4 text-amber-400 shrink-0" />
          <div>
            <div class="text-[10px] uppercase tracking-wider text-slate-500">Previous</div>
            <div class="font-semibold">{{ sequenceNeighbors.prev.label }}</div>
          </div>
        </RouterLink>
        <div v-else />

        <RouterLink
          v-if="sequenceNeighbors.next"
          :to="sequenceNeighbors.next.to"
          class="flex items-center justify-end gap-3 rounded-xl border border-slate-800 bg-[#0e131e] px-4 py-3 text-right text-sm text-slate-300 hover:border-amber-500/40 hover:text-white transition"
        >
          <div>
            <div class="text-[10px] uppercase tracking-wider text-slate-500">Next</div>
            <div class="font-semibold">{{ sequenceNeighbors.next.label }}</div>
          </div>
          <ArrowRight class="h-4 w-4 text-amber-400 shrink-0" />
        </RouterLink>
      </footer>
    </article>

    <!-- Sticky Right TOC on Desktop -->
    <aside v-if="page.toc?.length" class="hidden xl:block w-64 shrink-0">
      <div class="sticky top-22 rounded-2xl border border-slate-800/90 bg-[#0c1018] p-4 max-h-[calc(100vh-7rem)] overflow-y-auto">
        <div class="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
          <List class="h-3.5 w-3.5" />
          <span>On This Page</span>
        </div>
        <div class="space-y-1">
          <button
            v-for="item in page.toc"
            :key="item.id"
            @click="scrollToId(item.id)"
            class="block w-full truncate rounded-lg px-2.5 py-1.5 text-left text-xs text-slate-400 hover:bg-slate-800/70 hover:text-amber-300 transition cursor-pointer"
            :title="item.label"
          >
            {{ item.label }}
          </button>
        </div>
      </div>
    </aside>
  </div>
</template>
