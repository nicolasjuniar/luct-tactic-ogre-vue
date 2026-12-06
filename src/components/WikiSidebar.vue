<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { ChevronDown, ChevronRight, X } from 'lucide-vue-next';
import { NAV_GROUPS } from '../data/navigation.js';
import { assetUrl } from '../utils/assets.js';

defineProps({
  mobileOpen: { type: Boolean, default: false },
});

const emit = defineEmits(['close']);
const route = useRoute();

const openGroups = ref(
  Object.fromEntries(NAV_GROUPS.map((g) => [g.id, true]))
);

function toggleGroup(id) {
  openGroups.value[id] = !openGroups.value[id];
}

function isActive(to) {
  if (to === '/') return route.path === '/';
  if (to === '/report' && route.path.startsWith('/characters/')) return true;
  return route.path === to;
}
</script>

<template>
  <!-- Mobile Backdrop -->
  <div
    v-if="mobileOpen"
    class="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
    @click="emit('close')"
  />

  <aside
    class="fixed top-0 left-0 z-40 h-screen w-72 shrink-0 border-r border-slate-800/80 bg-[#0c1018] transition-transform duration-200 lg:sticky lg:top-16 lg:z-10 lg:h-[calc(100vh-4rem)] lg:translate-x-0"
    :class="mobileOpen ? 'translate-x-0' : '-translate-x-full'"
  >
    <div class="flex h-16 items-center justify-between border-b border-slate-800/80 px-4 lg:hidden">
      <div class="flex items-center gap-2.5">
        <img :src="assetUrl('/assets/characters/denim.gif')" alt="Denim" class="pixel-sprite h-7 w-7 object-contain" />
        <span class="font-display text-sm font-bold tracking-wide text-amber-300">Tactics Ogre Wiki</span>
      </div>
      <button
        @click="emit('close')"
        class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <X class="h-5 w-5" />
      </button>
    </div>

    <nav class="h-[calc(100%-4rem)] lg:h-full overflow-y-auto px-3 py-4 space-y-3">
      <div v-for="group in NAV_GROUPS" :key="group.id" class="space-y-1">
        <button
          @click="toggleGroup(group.id)"
          class="flex w-full items-center justify-between px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 hover:text-amber-300 transition"
        >
          <span>{{ group.label }}</span>
          <ChevronDown v-if="openGroups[group.id]" class="h-3.5 w-3.5" />
          <ChevronRight v-else class="h-3.5 w-3.5" />
        </button>

        <div v-show="openGroups[group.id]" class="space-y-0.5 pl-1">
          <RouterLink
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
            @click="emit('close')"
            class="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition"
            :class="
              isActive(item.to)
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-sm'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
            "
          >
            <span
              class="h-1.5 w-1.5 rounded-full shrink-0"
              :class="isActive(item.to) ? 'bg-amber-400' : 'bg-slate-700'"
            />
            <span class="truncate">{{ item.label }}</span>
          </RouterLink>
        </div>
      </div>
    </nav>
  </aside>
</template>
