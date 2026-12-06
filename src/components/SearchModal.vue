<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { Search, X, CornerDownLeft, Sparkles, User, BookOpen, BookMarked, MapPin, Sword } from 'lucide-vue-next';
import searchIndex from '../data/searchIndex.json';
import { useSearchModal } from '../composables/useSearchModal.js';
import { assetUrl } from '../utils/assets.js';

const router = useRouter();
const { isOpen, close, open } = useSearchModal();

const query = ref('');
const selectedIndex = ref(0);
const activeFilter = ref('All');
const inputRef = ref(null);

const filterTabs = ['All', 'Character', 'Academy', 'Walkthrough', 'Database', 'Treasure', 'Community'];

const results = computed(() => {
  const q = query.value.trim().toLowerCase();
  let pool = searchIndex;

  if (activeFilter.value !== 'All') {
    pool = pool.filter((item) => item.category === activeFilter.value);
  }

  if (!q) {
    return pool.filter((i) => !i.id.startsWith('toc:')).slice(0, 14);
  }

  const terms = q.split(/\s+/).filter(Boolean);
  const scored = [];
  for (const item of pool) {
    const titleL = item.title.toLowerCase();
    const subL = (item.subtitle || '').toLowerCase();
    const kwL = (item.keywords || '').toLowerCase();

    let matches = true;
    let score = 0;
    for (const t of terms) {
      if (titleL.includes(t)) {
        score += titleL.startsWith(t) ? 10 : 6;
      } else if (subL.includes(t)) {
        score += 3;
      } else if (kwL.includes(t)) {
        score += 1;
      } else {
        matches = false;
        break;
      }
    }
    if (matches) {
      if (item.id.startsWith('page:') || item.id.startsWith('char:')) score += 2;
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 30).map((s) => s.item);
});

watch(isOpen, async (val) => {
  if (val) {
    selectedIndex.value = 0;
    await nextTick();
    inputRef.value?.focus();
  } else {
    query.value = '';
  }
});

watch(results, () => {
  selectedIndex.value = 0;
});

function navigate(item) {
  if (!item) return;
  close();
  router.push(item.route);
}

function onKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    isOpen.value ? close() : open();
    return;
  }
  if (!isOpen.value) return;

  if (e.key === 'Escape') {
    close();
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (results.value.length) {
      selectedIndex.value = (selectedIndex.value + 1) % results.value.length;
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (results.value.length) {
      selectedIndex.value = (selectedIndex.value - 1 + results.value.length) % results.value.length;
    }
  } else if (e.key === 'Enter') {
    e.preventDefault();
    navigate(results.value[selectedIndex.value]);
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      @click.self="close"
    >
      <div class="w-full max-w-2xl overflow-hidden rounded-2xl border border-amber-500/30 bg-[#0f141e] shadow-2xl shadow-black/80">
        <!-- Search Input -->
        <div class="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
          <Search class="h-5 w-5 shrink-0 text-amber-400" />
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            placeholder="Search characters, classes, weapons, magic, chapters, treasure..."
            class="w-full bg-transparent text-sm sm:text-base text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            v-if="query"
            @click="query = ''"
            class="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          >
            <X class="h-4 w-4" />
          </button>
          <button
            @click="close"
            class="rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-xs text-slate-400 hover:text-slate-200"
          >
            ESC
          </button>
        </div>

        <!-- Category Filter Chips -->
        <div class="flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-[#0b0f17] px-4 py-2">
          <button
            v-for="tab in filterTabs"
            :key="tab"
            @click="activeFilter = tab"
            class="rounded-full px-2.5 py-1 text-xs font-medium transition"
            :class="
              activeFilter === tab
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
            "
          >
            {{ tab }}
          </button>
        </div>

        <!-- Results -->
        <div class="max-h-[60vh] overflow-y-auto p-2">
          <div v-if="results.length === 0" class="py-12 text-center text-sm text-slate-400">
            No matching entries found for "<span class="text-slate-200">{{ query }}</span>".
          </div>

          <button
            v-for="(item, idx) in results"
            :key="item.id"
            @click="navigate(item)"
            @mouseenter="selectedIndex = idx"
            class="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition"
            :class="idx === selectedIndex ? 'bg-amber-500/15 text-slate-100' : 'text-slate-300 hover:bg-slate-800/60'"
          >
            <div class="flex items-center gap-3 min-w-0">
              <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900">
                <img
                  v-if="item.sprite"
                  :src="assetUrl(item.sprite)"
                  :alt="item.title"
                  class="pixel-sprite max-h-7 max-w-7"
                />
                <User v-else-if="item.category === 'Character'" class="h-4 w-4 text-emerald-400" />
                <Sword v-else-if="item.category === 'Database'" class="h-4 w-4 text-amber-400" />
                <MapPin v-else-if="item.category === 'Treasure'" class="h-4 w-4 text-sky-400" />
                <BookMarked v-else-if="item.category === 'Community'" class="h-4 w-4 text-teal-400" />
                <Sparkles v-else-if="item.category === 'Academy'" class="h-4 w-4 text-purple-400" />
                <BookOpen v-else class="h-4 w-4 text-slate-400" />
              </div>
              <div class="min-w-0">
                <div class="truncate text-sm font-semibold text-slate-100">{{ item.title }}</div>
                <div class="truncate text-xs text-slate-400">{{ item.subtitle }}</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                {{ item.category }}
              </span>
              <CornerDownLeft v-if="idx === selectedIndex" class="h-3.5 w-3.5 text-amber-400" />
            </div>
          </button>
        </div>

        <div class="flex items-center justify-between border-t border-slate-800 bg-[#0b0f17] px-4 py-2 text-[11px] text-slate-500">
          <span>{{ searchIndex.length }} indexed entries across 162 wiki pages</span>
          <span>↑↓ Navigate · ↵ Open</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>
