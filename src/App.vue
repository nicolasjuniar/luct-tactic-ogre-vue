<script setup>
import { ref } from 'vue';
import { Menu, Search, Sun, Moon } from 'lucide-vue-next';
import WikiSidebar from './components/WikiSidebar.vue';
import SearchModal from './components/SearchModal.vue';
import ImageLightbox from './components/ImageLightbox.vue';
import { useSearchModal } from './composables/useSearchModal.js';
import { useTheme } from './composables/useTheme.js';
import { assetUrl } from './utils/assets.js';

const mobileMenuOpen = ref(false);
const { open: openSearch } = useSearchModal();
const { theme, toggle: toggleTheme } = useTheme();
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#090c12] text-slate-200">
    <!-- Top Header -->
    <header class="sticky top-0 z-30 h-16 border-b border-slate-800/90 bg-[#0b0f17]/90 backdrop-blur-md">
      <div class="mx-auto flex h-full max-w-[1560px] items-center justify-between gap-4 px-4 sm:px-6">
        <div class="flex items-center gap-3 min-w-0">
          <button
            @click="mobileMenuOpen = true"
            class="rounded-lg border border-slate-800 bg-slate-900/90 p-2 text-slate-300 hover:text-white lg:hidden"
            aria-label="Open navigation"
          >
            <Menu class="h-5 w-5" />
          </button>

          <RouterLink to="/" class="flex items-center gap-3 min-w-0">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-slate-900 shadow-inner">
              <img :src="assetUrl('/assets/characters/denim.gif')" alt="Tactics Ogre" class="pixel-sprite h-7 w-7 object-contain" />
            </div>
            <div class="min-w-0">
              <div class="font-display truncate whitespace-nowrap text-sm sm:text-base font-bold tracking-wide text-white">
                Tactics Ogre: <span class="text-amber-300">LUCT</span>
              </div>
              <div class="hidden 2xl:block text-[11px] text-slate-400">
                Let Us Cling Together · Complete Wiki Archive
              </div>
            </div>
          </RouterLink>
        </div>

        <!-- Desktop Quick Links -->
        <nav class="hidden md:flex items-center gap-1 text-xs font-medium">
          <RouterLink
            to="/academy"
            class="whitespace-nowrap rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800/80 hover:text-amber-300 transition"
            active-class="bg-amber-500/15 text-amber-300"
          >
            Academy
          </RouterLink>
          <RouterLink
            to="/valeria"
            class="whitespace-nowrap rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800/80 hover:text-amber-300 transition"
            active-class="bg-amber-500/15 text-amber-300"
          >
            Walkthrough
          </RouterLink>
          <RouterLink
            to="/report"
            class="whitespace-nowrap rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800/80 hover:text-amber-300 transition"
            active-class="bg-amber-500/15 text-amber-300"
          >
            Characters
          </RouterLink>
          <RouterLink
            to="/weapons"
            class="whitespace-nowrap rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800/80 hover:text-amber-300 transition"
            active-class="bg-amber-500/15 text-amber-300"
          >
            Arsenal
          </RouterLink>
          <RouterLink
            to="/community/battle-mechanics"
            class="whitespace-nowrap rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800/80 hover:text-amber-300 transition"
            active-class="bg-amber-500/15 text-amber-300"
          >
            Community
          </RouterLink>
          <RouterLink
            to="/walkthrough/hell"
            class="whitespace-nowrap rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800/80 hover:text-amber-300 transition"
            active-class="bg-amber-500/15 text-amber-300"
          >
            Hell Gate
          </RouterLink>
        </nav>

        <!-- Theme Toggle -->
        <button
          @click="toggleTheme"
          class="rounded-xl border border-slate-700/80 bg-slate-900/90 p-2 text-amber-400 hover:border-amber-500/50 hover:text-amber-300 transition cursor-pointer"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          :title="theme === 'dark' ? 'Light theme' : 'Dark theme'"
        >
          <Sun v-if="theme === 'dark'" class="h-4 w-4" />
          <Moon v-else class="h-4 w-4" />
        </button>

        <!-- Global Search Button -->
        <button
          @click="openSearch"
          class="flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 text-xs text-slate-400 hover:border-amber-500/50 hover:text-slate-200 transition cursor-pointer"
        >
          <Search class="h-4 w-4 text-amber-400" />
          <span class="hidden sm:inline">Search wiki...</span>
          <kbd class="hidden sm:inline rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">⌘K</kbd>
        </button>
      </div>
    </header>

    <!-- Main Layout -->
    <div class="mx-auto flex w-full max-w-[1560px] flex-1">
      <WikiSidebar :mobile-open="mobileMenuOpen" @close="mobileMenuOpen = false" />

      <main class="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
        <RouterView />

        <footer class="mt-8 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-500">
          Tactics Ogre: LUCT Wiki · Static offline edition
        </footer>
      </main>
    </div>

    <SearchModal />
    <ImageLightbox />
  </div>
</template>
