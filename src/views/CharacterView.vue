<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowLeft, ArrowRight, Users, ChevronRight, Home } from 'lucide-vue-next';
import { loadCharacterPage } from '../utils/pageLoader.js';
import WikiHtmlRenderer from '../components/WikiHtmlRenderer.vue';
import { assetUrl } from '../utils/assets.js';

const route = useRoute();
const character = ref(null);
const loading = ref(true);

async function fetchCharacter() {
  loading.value = true;
  character.value = await loadCharacterPage(route.params.slug);
  loading.value = false;
}

watch(() => route.params.slug, fetchCharacter, { immediate: true });
</script>

<template>
  <div v-if="loading" class="space-y-4 py-10">
    <div class="h-32 w-full animate-pulse rounded-2xl bg-slate-800/70" />
    <div class="h-72 w-full animate-pulse rounded-2xl bg-slate-800/40" />
  </div>

  <div v-else-if="character" class="max-w-4xl mx-auto space-y-6 pb-16">
    <!-- Breadcrumb -->
    <div class="flex flex-wrap items-center gap-2 text-xs text-slate-400">
      <RouterLink to="/" class="inline-flex items-center gap-1 hover:text-amber-300">
        <Home class="h-3.5 w-3.5" />
        <span>Home</span>
      </RouterLink>
      <ChevronRight class="h-3.5 w-3.5 text-slate-600" />
      <RouterLink to="/report" class="hover:text-amber-300">Warren Report</RouterLink>
      <ChevronRight class="h-3.5 w-3.5 text-slate-600" />
      <span class="text-amber-300 font-medium">{{ character.title }}</span>
    </div>

    <!-- Character Summary Hero Card -->
    <section class="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#121826] to-[#0b0f17] p-6 sm:p-8 shadow-xl">
      <div class="flex flex-col sm:flex-row items-center gap-6">
        <div class="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-amber-500/30 bg-slate-950/90 p-3 shadow-inner">
          <img
            :src="assetUrl(character.spriteImg)"
            :alt="character.displayName"
            class="pixel-sprite h-20 w-20 object-contain"
          />
        </div>

        <div class="flex-1 text-center sm:text-left space-y-2">
          <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span
              class="rounded-full border border-slate-700 bg-slate-900/90 px-3 py-0.5 text-xs font-bold"
              :style="{ color: character.factionColor }"
            >
              {{ character.faction }}
            </span>
            <span class="rounded-full border border-slate-700 bg-slate-900/90 px-3 py-0.5 text-xs font-medium text-slate-300">
              {{ character.element }} · {{ character.alignment }}
            </span>
          </div>

          <h1 class="font-display text-3xl sm:text-4xl font-bold text-white">{{ character.title }}</h1>

          <div v-if="character.elementImg" class="flex items-center justify-center sm:justify-start gap-2 pt-1">
            <img :src="assetUrl(character.elementImg)" :alt="character.element" class="pixel-sprite h-7 w-7 object-contain" />
            <span class="text-xs text-slate-400">Guardian Element &amp; Alignment Emblem</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Full Preserved Character Bio & Lore -->
    <section class="rounded-2xl border border-slate-800/80 bg-[#0d121c] p-5 sm:p-8 shadow-xl">
      <WikiHtmlRenderer :html="character.contentHtml" />
    </section>

    <!-- Prev / Next Character Bar -->
    <footer class="flex flex-wrap items-center justify-between gap-3">
      <RouterLink
        v-if="character.prevChar"
        :to="`/characters/${character.prevChar.slug}`"
        class="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0e131e] px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-amber-500/40 hover:text-white transition"
      >
        <ArrowLeft class="h-4 w-4 text-amber-400" />
        <span>{{ character.prevChar.label }}</span>
      </RouterLink>
      <div v-else />

      <RouterLink
        to="/report"
        class="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
      >
        <Users class="h-4 w-4" />
        <span>All Characters</span>
      </RouterLink>

      <RouterLink
        v-if="character.nextChar"
        :to="`/characters/${character.nextChar.slug}`"
        class="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0e131e] px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-amber-500/40 hover:text-white transition"
      >
        <span>{{ character.nextChar.label }}</span>
        <ArrowRight class="h-4 w-4 text-amber-400" />
      </RouterLink>
      <div v-else />
    </footer>
  </div>

  <div v-else class="py-16 text-center space-y-4">
    <p class="text-slate-400">Character entry not found.</p>
    <RouterLink to="/report" class="inline-block rounded-xl bg-amber-500/20 px-4 py-2 text-sm text-amber-300">
      Return to Warren Report
    </RouterLink>
  </div>
</template>
