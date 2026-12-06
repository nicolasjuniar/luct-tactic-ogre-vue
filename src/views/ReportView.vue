<script setup>
import { ref, computed } from 'vue';
import { Search, Users, Sparkles, Trophy, ArrowRight } from 'lucide-vue-next';
import characters from '../data/characters.json';
import { assetUrl } from '../utils/assets.js';

const search = ref('');
const selectedFaction = ref('All');
const selectedElement = ref('All');
const selectedAlignment = ref('All');

const factions = ['All', 'Walstanian', 'Gargastan', 'Bacrum', 'Zenobian', 'Lodis', 'Ivalian', 'Indistinct'];
const elements = ['All', 'Fire', 'Earth', 'Water', 'Wind', 'Variable'];
const alignments = ['All', 'Law', 'Neutral', 'Chaos', 'Variable'];

const filteredCharacters = computed(() => {
  const q = search.value.trim().toLowerCase();
  return characters.filter((c) => {
    if (selectedFaction.value !== 'All' && c.faction !== selectedFaction.value) return false;
    if (selectedElement.value !== 'All' && c.element !== selectedElement.value) return false;
    if (selectedAlignment.value !== 'All' && c.alignment !== selectedAlignment.value) return false;
    if (q) {
      const hay = `${c.title} ${c.displayName} ${c.reportLabel} ${c.faction} ${c.excerpt}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});

function elementBadgeClass(el) {
  switch (el) {
    case 'Fire': return 'border-rose-500/30 bg-rose-500/10 text-rose-300';
    case 'Earth': return 'border-lime-500/30 bg-lime-500/10 text-lime-300';
    case 'Water': return 'border-sky-500/30 bg-sky-500/10 text-sky-300';
    case 'Wind': return 'border-amber-300/30 bg-amber-300/10 text-amber-200';
    default: return 'border-slate-600/40 bg-slate-800/70 text-slate-300';
  }
}

function alignBadgeClass(al) {
  switch (al) {
    case 'Law': return 'text-emerald-300';
    case 'Neutral': return 'text-yellow-300';
    case 'Chaos': return 'text-sky-300';
    default: return 'text-slate-400';
  }
}
</script>

<template>
  <div class="space-y-8 pb-16">
    <!-- Warren Report Intro Card -->
    <section class="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#101824] to-[#0a0e16] p-6 sm:p-8 shadow-xl">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div class="space-y-3 max-w-2xl">
          <div class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Users class="h-3.5 w-3.5" />
            The Warren Report · {{ characters.length }} Character Profiles
          </div>
          <h1 class="font-display text-3xl sm:text-4xl font-bold text-white">The Warren Report</h1>
          <div class="space-y-2 text-sm text-slate-300 leading-relaxed">
            <p>
              <span class="font-bold text-emerald-300">Warren:</span>
              Greetings. I am Warren Moon, and the general reporter for Tactics Ogre. In this report, you will find
              information on all kinds of characters, even ones that aren't normally listed in the game.
            </p>
            <p>
              <span class="font-bold text-green-400">Chris:</span>
              We also host the Mystery Character competition—identify guest characters from other classic RPGs, and view
              past champions in the <RouterLink to="/arena" class="text-amber-300 underline">Winner's Arena</RouterLink>!
            </p>
          </div>
        </div>

        <!-- Mystery Character 45 Box + Legend -->
        <div class="flex flex-col sm:flex-row gap-4 shrink-0">
          <div class="flex flex-col items-center justify-center rounded-xl border border-amber-500/30 bg-slate-950/80 p-4 text-center">
            <span class="text-xs font-bold text-amber-300">Mystery Character 45</span>
            <img :src="assetUrl('/assets/characters/nicetry.gif')" alt="Mystery Character 45" class="pixel-sprite my-3 h-14 w-14 object-contain" />
            <RouterLink to="/mystery" class="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300 hover:underline">
              <Trophy class="h-3 w-3" /> Contest Archive
            </RouterLink>
          </div>

          <div class="rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-xs space-y-2">
            <div class="font-semibold text-slate-200 flex items-center gap-1.5">
              <Sparkles class="h-3.5 w-3.5 text-amber-400" />
              Element &amp; Alignment Key
            </div>
            <div class="flex items-center gap-3 pt-1">
              <div class="flex flex-col items-center gap-1">
                <img :src="assetUrl('/assets/fire.gif')" alt="Fire" class="pixel-sprite h-7 w-7" />
                <span class="text-rose-400 font-medium">Fire</span>
              </div>
              <div class="flex flex-col items-center gap-1">
                <img :src="assetUrl('/assets/earth.gif')" alt="Earth" class="pixel-sprite h-7 w-7" />
                <span class="text-lime-400 font-medium">Earth</span>
              </div>
              <div class="flex flex-col items-center gap-1">
                <img :src="assetUrl('/assets/water.gif')" alt="Water" class="pixel-sprite h-7 w-7" />
                <span class="text-sky-400 font-medium">Water</span>
              </div>
              <div class="flex flex-col items-center gap-1">
                <img :src="assetUrl('/assets/wind.gif')" alt="Wind" class="pixel-sprite h-7 w-7" />
                <span class="text-amber-200 font-medium">Wind</span>
              </div>
            </div>
            <div class="border-t border-slate-800 pt-2 text-[11px] text-slate-400">
              <span class="font-bold text-emerald-300">L</span> Law ·
              <span class="font-bold text-yellow-300">N</span> Neutral ·
              <span class="font-bold text-sky-300">C</span> Chaos
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Filter Toolbar -->
    <section class="rounded-2xl border border-slate-800 bg-[#0d121c] p-4 sm:p-5 space-y-4">
      <div class="flex flex-col md:flex-row gap-3">
        <div class="relative flex-1">
          <Search class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            v-model="search"
            type="text"
            placeholder="Search character by name, title, faction, or lore..."
            class="w-full rounded-xl border border-slate-700 bg-slate-900 py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400/60 focus:outline-none"
          />
        </div>
        <div class="flex flex-wrap gap-2">
          <select
            v-model="selectedFaction"
            class="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 focus:border-amber-400/60 focus:outline-none"
          >
            <option v-for="f in factions" :key="f" :value="f">Faction: {{ f }}</option>
          </select>
          <select
            v-model="selectedElement"
            class="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 focus:border-amber-400/60 focus:outline-none"
          >
            <option v-for="e in elements" :key="e" :value="e">Element: {{ e }}</option>
          </select>
          <select
            v-model="selectedAlignment"
            class="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 focus:border-amber-400/60 focus:outline-none"
          >
            <option v-for="a in alignments" :key="a" :value="a">Alignment: {{ a }}</option>
          </select>
        </div>
      </div>

      <div class="flex items-center justify-between text-xs text-slate-400">
        <span>Showing <strong class="text-slate-200">{{ filteredCharacters.length }}</strong> of {{ characters.length }} characters</span>
        <button
          v-if="search || selectedFaction !== 'All' || selectedElement !== 'All' || selectedAlignment !== 'All'"
          @click="search = ''; selectedFaction = 'All'; selectedElement = 'All'; selectedAlignment = 'All'"
          class="text-amber-300 hover:underline cursor-pointer"
        >
          Reset filters
        </button>
      </div>
    </section>

    <!-- Character Grid -->
    <section class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <RouterLink
        v-for="char in filteredCharacters"
        :key="char.slug"
        :to="char.route"
        class="group flex items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-[#0e131e] p-3.5 transition hover:-translate-y-0.5 hover:border-amber-500/40 hover:bg-[#131a29]"
      >
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-950/90 p-1.5">
          <img :src="assetUrl(char.spriteImg)" :alt="char.displayName" class="pixel-sprite max-h-11 max-w-11 object-contain" loading="lazy" />
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-1">
            <h2 class="truncate text-sm font-bold text-white group-hover:text-amber-300 transition">
              {{ char.reportLabel || char.displayName }}
            </h2>
            <ArrowRight class="h-3.5 w-3.5 shrink-0 text-slate-600 group-hover:text-amber-300 transition" />
          </div>
          <div class="mt-0.5 truncate text-[11px] font-medium" :style="{ color: char.factionColor }">
            {{ char.faction }}
          </div>
          <div class="mt-1.5 flex items-center gap-1.5">
            <span class="rounded-md border px-1.5 py-0.5 text-[10px] font-semibold" :class="elementBadgeClass(char.element)">
              {{ char.element }}
            </span>
            <span class="text-[10px] font-bold" :class="alignBadgeClass(char.alignment)">
              {{ char.alignment }}
            </span>
          </div>
        </div>
      </RouterLink>
    </section>
  </div>
</template>
