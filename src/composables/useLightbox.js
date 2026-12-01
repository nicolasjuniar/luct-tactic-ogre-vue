import { ref } from 'vue';

const activeImage = ref(null);

export function useLightbox() {
  return {
    activeImage,
    openImage: (src, alt = '') => {
      activeImage.value = { src, alt };
    },
    closeImage: () => {
      activeImage.value = null;
    },
  };
}
