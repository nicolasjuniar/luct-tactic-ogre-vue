import { ref } from 'vue';

const STORAGE_KEY = 'luct-wiki-theme';

function readTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

const theme = ref(readTheme());

function apply(next) {
  theme.value = next;
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle('dark', next === 'dark');
  }
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable in private/file mode; the theme still applies.
  }
}

if (typeof document !== 'undefined') {
  apply(theme.value);
}

export function useTheme() {
  return {
    theme,
    toggle: () => apply(theme.value === 'dark' ? 'light' : 'dark'),
    setTheme: apply,
  };
}
