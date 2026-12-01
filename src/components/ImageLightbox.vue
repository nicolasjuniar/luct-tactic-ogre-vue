<script setup>
import { onMounted, onUnmounted } from 'vue';
import { X, ZoomIn } from 'lucide-vue-next';
import { useLightbox } from '../composables/useLightbox.js';

const { activeImage, closeImage } = useLightbox();

function onKey(e) {
  if (e.key === 'Escape' && activeImage.value) {
    closeImage();
  }
}

onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="activeImage"
      class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4"
      @click.self="closeImage"
    >
      <div class="mb-3 flex w-full max-w-5xl items-center justify-between text-slate-200">
        <div class="flex items-center gap-2 text-sm font-medium">
          <ZoomIn class="h-4 w-4 text-amber-400" />
          <span>{{ activeImage.alt }}</span>
        </div>
        <button
          @click="closeImage"
          class="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white"
        >
          <X class="h-5 w-5" />
        </button>
      </div>
      <div class="max-h-[85vh] max-w-6xl overflow-auto rounded-xl border border-slate-700/70 bg-slate-950 p-2 shadow-2xl">
        <img
          :src="activeImage.src"
          :alt="activeImage.alt"
          class="max-h-[80vh] w-auto rounded-lg object-contain"
        />
      </div>
    </div>
  </Teleport>
</template>
