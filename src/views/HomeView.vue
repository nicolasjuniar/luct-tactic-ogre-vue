<script setup>
import { Search, BookOpen, Users, Map, Sword, Sparkles, ArrowRight, Clock } from 'lucide-vue-next';
import guideSections from '../data/guideSections.json';
import { useSearchModal } from '../composables/useSearchModal.js';
import { assetUrl } from '../utils/assets.js';

const { open: openSearch } = useSearchModal();

const quickLinks = [
  {
    title: 'The Academy',
    desc: 'Every male, female, special, dragon, beast, and restricted class with stat growth & requirements.',
    to: '/academy',
    icon: Sparkles,
    accent: 'from-amber-500/20 to-orange-500/5 border-amber-500/30 text-amber-300',
  },
  {
    title: 'Walkthrough & Atlas',
    desc: 'All 4 chapters across Law, Neutral, and Chaos routes, plus 100-floor Hell Gate & Eden.',
    to: '/valeria',
    icon: Map,
    accent: 'from-teal-500/20 to-emerald-500/5 border-teal-500/30 text-teal-300',
  },
  {
    title: 'Warren Report',
    desc: '117 character profiles, faction lore, alignment icons, and Mystery Character archives.',
    to: '/report',
    icon: Users,
    accent: 'from-emerald-500/20 to-green-500/5 border-emerald-500/30 text-emerald-300',
  },
  {
    title: 'Arsenal & Magic',
    desc: 'Complete weapons, armor, items, elemental spells, and 90+ special abilities.',
    to: '/weapons',
    icon: Sword,
    accent: 'from-sky-500/20 to-indigo-500/5 border-sky-500/30 text-sky-300',
  },
];
</script>

<template>
  <div class="space-y-10 pb-12">
    <!-- Hero Banner -->
    <section class="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#121826] via-[#0e131e] to-[#0a0d14] p-6 sm:p-10 shadow-2xl">
      <div class="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
      <div class="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

      <div class="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div class="max-w-2xl space-y-4">
          <div class="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-amber-300 uppercase">
            <BookOpen class="h-3.5 w-3.5" />
            Valerian Isles Tactical Compendium
          </div>

          <h1 class="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Tactics Ogre
            <span class="block text-xl sm:text-2xl font-semibold text-amber-300/90 mt-1">
              Let Us Cling Together
            </span>
          </h1>

          <div class="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5">
            <img :src="assetUrl('/assets/characters/chris.gif')" alt="Chris" class="pixel-sprite h-10 w-10 shrink-0 object-contain" />
            <p class="text-sm text-slate-300 leading-relaxed">
              <span class="font-semibold text-emerald-400">Chris:</span>
              The fight for Valeria is far from over. Train your troops in the Academy, then follow Denim across
              the Law, Neutral, and Chaos routes.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button
              @click="openSearch"
              class="inline-flex items-center gap-2.5 rounded-xl border border-amber-400/40 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-200 hover:bg-amber-500/25 transition cursor-pointer"
            >
              <Search class="h-4 w-4" />
              <span>Search the Compendium</span>
              <kbd class="ml-1 rounded bg-slate-900/90 px-1.5 py-0.5 text-[11px] font-mono text-amber-300/80 border border-amber-500/20">⌘K</kbd>
            </button>
            <RouterLink
              to="/valeria"
              class="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:bg-slate-800 transition"
            >
              <span>Explore Valeria Map</span>
              <ArrowRight class="h-4 w-4" />
            </RouterLink>
          </div>
        </div>

        <!-- Iconic Protagonist Sprites Showcase -->
        <div class="flex shrink-0 flex-col items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-5 sm:px-7">
          <div class="flex items-end gap-5">
            <div class="flex flex-col items-center gap-1.5">
              <img :src="assetUrl('/assets/characters/denim.gif')" alt="Denim" class="pixel-sprite h-16 w-16 object-contain" />
              <span class="text-[11px] font-medium text-teal-300">Denim</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <img :src="assetUrl('/assets/characters/kachua.gif')" alt="Kachua" class="pixel-sprite h-16 w-16 object-contain" />
              <span class="text-[11px] font-medium text-rose-300">Kachua</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
              <img :src="assetUrl('/assets/characters/vice.gif')" alt="Vice" class="pixel-sprite h-16 w-16 object-contain" />
              <span class="text-[11px] font-medium text-amber-300">Vice</span>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2 border-t border-slate-800 pt-3 text-center w-full">
            <div>
              <div class="text-sm font-bold text-white">162</div>
              <div class="text-[10px] uppercase tracking-wider text-slate-400">Pages</div>
            </div>
            <div>
              <div class="text-sm font-bold text-white">117</div>
              <div class="text-[10px] uppercase tracking-wider text-slate-400">Characters</div>
            </div>
            <div>
              <div class="text-sm font-bold text-white">3 Routes</div>
              <div class="text-[10px] uppercase tracking-wider text-slate-400">L · N · C</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Access Pillars -->
    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <RouterLink
        v-for="card in quickLinks"
        :key="card.to"
        :to="card.to"
        class="group rounded-2xl border bg-gradient-to-br p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
        :class="card.accent"
      >
        <div class="flex items-center justify-between">
          <component :is="card.icon" class="h-5 w-5" />
          <ArrowRight class="h-4 w-4 opacity-60 transition group-hover:translate-x-1 group-hover:opacity-100" />
        </div>
        <h2 class="font-display mt-3 text-lg font-bold text-white">{{ card.title }}</h2>
        <p class="mt-1.5 text-xs leading-relaxed text-slate-300">{{ card.desc }}</p>
      </RouterLink>
    </section>

    <!-- The Guide Directory (All 14 Original Sections) -->
    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="font-display text-2xl font-bold text-white">The Guide</h2>
          <p class="text-sm text-slate-400">Every section from the original Tactics Ogre compendium, indexed and modernized.</p>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <div
          v-for="sec in guideSections"
          :key="sec.title"
          class="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0e131d] p-5 transition hover:border-amber-500/40 hover:bg-[#111826]"
        >
          <div class="flex items-start gap-4">
            <RouterLink
              :to="sec.primaryRoute"
              class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/90 p-2 group-hover:border-amber-500/40"
            >
              <img
                v-if="sec.sprite"
                :src="assetUrl(sec.sprite)"
                :alt="sec.title"
                class="pixel-sprite max-h-12 max-w-12 object-contain"
              />
            </RouterLink>
            <div class="min-w-0 flex-1 space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <template v-for="(lnk, idx) in sec.links" :key="lnk.route">
                  <RouterLink
                    :to="lnk.route"
                    class="font-display text-base font-bold text-amber-300 hover:text-amber-200 hover:underline"
                  >
                    {{ lnk.label }}
                  </RouterLink>
                  <span v-if="idx < sec.links.length - 1" class="text-slate-600">·</span>
                </template>
              </div>
              <p class="text-xs sm:text-[13px] leading-relaxed text-slate-300">
                {{ sec.description }}
              </p>
            </div>
          </div>

          <div v-if="sec.updated" class="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
            <span class="inline-flex items-center gap-1.5">
              <Clock class="h-3 w-3 text-slate-500" />
              Updated {{ sec.updated }}
            </span>
            <RouterLink
              :to="sec.primaryRoute"
              class="inline-flex items-center gap-1 font-medium text-amber-400/90 hover:text-amber-300"
            >
              Open <ArrowRight class="h-3 w-3" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>
