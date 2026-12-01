const pageModules = import.meta.glob('../data/pages/*.json');

export async function loadWikiPage(slug) {
  const key = `../data/pages/${slug}.json`;
  const loader = pageModules[key];
  if (!loader) return null;
  const mod = await loader();
  return mod.default || mod;
}

export async function loadCharacterPage(slug) {
  return loadWikiPage(`char_${slug}`);
}
