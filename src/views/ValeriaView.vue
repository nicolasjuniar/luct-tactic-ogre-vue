<script setup>
import { ref } from 'vue';
import { Map, Compass, Flame, MapPin, ArrowRight, ZoomIn } from 'lucide-vue-next';
import { useLightbox } from '../composables/useLightbox.js';
import { assetUrl } from '../utils/assets.js';

const { openImage } = useLightbox();
const hoveredPin = ref(null);

// Converted from original ogremap.jpg (512x256) coordinates to responsive percentages
const mapPins = [
  { id: 'hell', label: 'Hell Gate', region: '100-Floor Dungeon', to: '/walkthrough/hell', x: 12, y: 15, color: 'bg-rose-500' },
  { id: 'botegen', label: 'Lake Botegen', region: 'Unknown Territories', to: '/treasure/unknown#botegen', x: 18, y: 31, color: 'bg-sky-400' },
  { id: 'brumor', label: 'Brumor', region: 'Unknown Territories', to: '/treasure/unknown#brumor', x: 38, y: 21, color: 'bg-sky-400' },
  { id: 'madra', label: 'Madra', region: 'Unknown Territories', to: '/treasure/unknown#madra', x: 43, y: 41, color: 'bg-sky-400' },
  { id: 'eden', label: 'Eden', region: 'Forbidden Shrine', to: '/walkthrough/eden', x: 82, y: 51, color: 'bg-amber-400' },
  { id: 'walsta', label: 'Walsta Region', region: 'Griate · Amorika · Baramus', to: '/treasure/walsta', x: 56, y: 78, color: 'bg-teal-400' },
  { id: 'gargastan', label: 'Gargastan Region', region: 'Coritani · Ashton · Bordo', to: '/treasure/gargastan', x: 25, y: 65, color: 'bg-emerald-400' },
  { id: 'bacrum', label: 'Bacrum Region', region: 'Heigm · Banisha · Fiduc', to: '/treasure/bacrum', x: 75, y: 28, color: 'bg-purple-400' },
];

const walkthroughSections = [
  { title: 'Treasure Guide: Walsta Region', to: '/treasure/walsta', tag: 'Atlas & LUK Drops', color: 'border-teal-500/30 hover:border-teal-400' },
  { title: 'Treasure Guide: Gargastan Region', to: '/treasure/gargastan', tag: 'Atlas & LUK Drops', color: 'border-emerald-500/30 hover:border-emerald-400' },
  { title: 'Treasure Guide: Bacrum Region', to: '/treasure/bacrum', tag: 'Atlas & LUK Drops', color: 'border-purple-500/30 hover:border-purple-400' },
  { title: 'Unknown Territories', to: '/treasure/unknown', tag: 'Atlas & LUK Drops', color: 'border-sky-500/30 hover:border-sky-400' },
  { title: 'Hell Gate Guide', to: '/walkthrough/hell', tag: '100 Floors · Roderick', color: 'border-rose-500/30 hover:border-rose-400' },
  { title: 'Eden Guide', to: '/walkthrough/eden', tag: 'Shrine Dungeon', color: 'border-amber-500/30 hover:border-amber-400' },
  { title: 'Chapter One', to: '/walkthrough/one', tag: 'Prologue & Baramus', color: 'border-slate-700 hover:border-amber-400' },
  { title: 'Chapter Two · Chaos Route', to: '/walkthrough/twoc', tag: 'Chaos Path', color: 'border-sky-500/30 hover:border-sky-400' },
  { title: 'Chapter Two · Law Route', to: '/walkthrough/twol', tag: 'Law Path', color: 'border-emerald-500/30 hover:border-emerald-400' },
  { title: 'Chapter Three · Chaos Route', to: '/walkthrough/threec', tag: 'Chaos Path', color: 'border-sky-500/30 hover:border-sky-400' },
  { title: 'Chapter Three · Neutral Route', to: '/walkthrough/threen', tag: 'Neutral Path', color: 'border-yellow-500/30 hover:border-yellow-400' },
  { title: 'Chapter Three · Law Route', to: '/walkthrough/threel', tag: 'Law Path', color: 'border-emerald-500/30 hover:border-emerald-400' },
  { title: 'Chapter Four', to: '/walkthrough/four', tag: 'Finale & Secrets', color: 'border-amber-500/40 hover:border-amber-300' },
];
</script>

<template>
  <div class="space-y-8 pb-16">
    <!-- Header -->
    <section class="rounded-2xl border border-teal-500/25 bg-gradient-to-br from-[#101924] to-[#0a0f17] p-6 sm:p-8 shadow-xl">
      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div class="space-y-3 max-w-2xl">
          <div class="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300">
            <Map class="h-3.5 w-3.5" />
            Valeria World Atlas &amp; Walkthrough
          </div>
          <h1 class="font-display text-3xl sm:text-4xl font-bold text-white">Valeria</h1>
          <p class="text-sm text-slate-300 leading-relaxed">
            <span class="font-bold text-teal-300">Denim:</span>
            This section covers the land of Valeria itself—complete chapter walkthroughs across Law, Neutral, and Chaos
            routes, plus battlefield maps marked with every buried treasure spot.
          </p>
        </div>
        <div class="flex items-center gap-3 shrink-0 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <img :src="assetUrl('/assets/characters/denim.gif')" alt="Denim" class="pixel-sprite h-12 w-12 object-contain" />
          <img :src="assetUrl('/assets/characters/chris.gif')" alt="Chris" class="pixel-sprite h-12 w-12 object-contain" />
        </div>
      </div>
    </section>

    <!-- Interactive Valeria Map -->
    <section class="rounded-2xl border border-slate-800 bg-[#0d121c] p-5 sm:p-7 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-display text-xl font-bold text-white flex items-center gap-2">
            <Compass class="h-5 w-5 text-amber-400" />
            Interactive Map of Valeria
          </h2>
          <p class="text-xs text-slate-400">Click any marker on the map to jump directly to its region treasure guide or dungeon.</p>
        </div>
        <button
          @click="openImage(assetUrl('/assets/ogremap.jpg'), 'Valeria Classic Map')"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs text-slate-200 hover:border-amber-400/50 cursor-pointer"
        >
          <ZoomIn class="h-3.5 w-3.5 text-amber-400" /> Full Image
        </button>
      </div>

      <div class="relative mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 shadow-2xl">
        <img :src="assetUrl('/assets/ogremap.jpg')" alt="Map of Valeria" class="w-full h-auto block select-none" />

        <RouterLink
          v-for="pin in mapPins"
          :key="pin.id"
          :to="pin.to"
          @mouseenter="hoveredPin = pin.id"
          @mouseleave="hoveredPin = null"
          class="group absolute -translate-x-1/2 -translate-y-1/2"
          :style="{ left: pin.x + '%', top: pin.y + '%' }"
        >
          <span
            class="flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full border-2 border-white shadow-lg transition group-hover:scale-125"
            :class="pin.color"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          <span
            class="pointer-events-none absolute left-1/2 bottom-full mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-950/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xl transition"
            :class="hoveredPin === pin.id ? 'opacity-100 translate-y-0' : 'opacity-90'"
          >
            {{ pin.label }}
            <span class="block text-[9px] font-normal text-amber-300">{{ pin.region }}</span>
          </span>
        </RouterLink>
      </div>
    </section>

    <!-- Walkthrough Chapters & Sub-Guides Grid -->
    <section class="space-y-4">
      <h2 class="font-display text-2xl font-bold text-white">Walkthrough &amp; Treasure Sections</h2>
      <div class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="sec in walkthroughSections"
          :key="sec.to"
          :to="sec.to"
          class="group flex items-center justify-between rounded-xl border bg-[#0e131e] p-4 transition hover:-translate-y-0.5 hover:bg-[#131a29]"
          :class="sec.color"
        >
          <div>
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">{{ sec.tag }}</div>
            <div class="mt-0.5 font-display text-sm sm:text-base font-bold text-white group-hover:text-amber-300 transition">
              {{ sec.title }}
            </div>
          </div>
          <ArrowRight class="h-4 w-4 text-slate-500 group-hover:text-amber-300 group-hover:translate-x-0.5 transition shrink-0" />
        </RouterLink>
      </div>
    </section>

    <!-- Fan-Submitted High-Res Valeria Maps -->
    <section class="rounded-2xl border border-slate-800 bg-[#0d121c] p-5 sm:p-7 space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="font-display text-xl font-bold text-white">Additional Fan-Submitted Valeria Maps</h2>
          <p class="text-xs text-slate-400">Click any map to open the full-resolution zoom view.</p>
        </div>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <button
          @click="openImage(assetUrl('/assets/TOLUCTValerianIslesMap.jpg'), 'Tactics Ogre Valerian Isles Map')"
          class="group overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 text-left cursor-zoom-in"
        >
          <img
            :src="assetUrl('/assets/TOLUCTValerianIslesMap.jpg')"
            alt="Tactics Ogre Valerian Isles Map"
            class="w-full h-64 object-cover transition duration-300 group-hover:scale-105"
          />
          <div class="flex items-center justify-between px-4 py-3 text-xs text-slate-300">
            <span class="font-semibold">Valerian Isles Regional Map</span>
            <ZoomIn class="h-4 w-4 text-amber-400" />
          </div>
        </button>

        <button
          @click="openImage(assetUrl('/assets/TOLUCTlocationmap.jpg'), 'Tactics Ogre LUCT Location Map')"
          class="group overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 text-left cursor-zoom-in"
        >
          <img
            :src="assetUrl('/assets/TOLUCTlocationmap.jpg')"
            alt="Tactics Ogre LUCT Location Map"
            class="w-full h-64 object-cover transition duration-300 group-hover:scale-105"
          />
          <div class="flex items-center justify-between px-4 py-3 text-xs text-slate-300">
            <span class="font-semibold">Battlefield &amp; Town Location Map</span>
            <ZoomIn class="h-4 w-4 text-amber-400" />
          </div>
        </button>
      </div>
    </section>
  </div>
</template>
