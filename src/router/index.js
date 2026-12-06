import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import WikiPageView from '../views/WikiPageView.vue';
import ReportView from '../views/ReportView.vue';
import CharacterView from '../views/CharacterView.vue';
import ValeriaView from '../views/ValeriaView.vue';
import { SLUG_TO_ROUTE } from '../data/navigation.js';

const wikiRoutes = [
  { path: '/academy', name: 'academy', component: WikiPageView, props: { slug: 'academy' } },
  { path: '/academy/basic', name: 'basic', component: WikiPageView, props: { slug: 'basic' } },
  { path: '/academy/fbasic', name: 'fbasic', component: WikiPageView, props: { slug: 'fbasic' } },
  { path: '/academy/advanced', name: 'advanced', component: WikiPageView, props: { slug: 'advanced' } },
  { path: '/academy/fadvanced', name: 'fadvanced', component: WikiPageView, props: { slug: 'fadvanced' } },
  { path: '/academy/special', name: 'special', component: WikiPageView, props: { slug: 'special' } },
  { path: '/academy/dragon', name: 'dragon', component: WikiPageView, props: { slug: 'dragon' } },
  { path: '/academy/beast', name: 'beast', component: WikiPageView, props: { slug: 'beast' } },
  { path: '/academy/restricted', name: 'restricted', component: WikiPageView, props: { slug: 'restricted' } },
  { path: '/academy/misc', name: 'misc', component: WikiPageView, props: { slug: 'misc' } },
  { path: '/inquisition', name: 'inquisition', component: WikiPageView, props: { slug: 'inquisition' } },
  { path: '/tutorial', name: 'tutorial', component: WikiPageView, props: { slug: 'tutorial' } },
  { path: '/valeria', name: 'valeria', component: ValeriaView },
  { path: '/walkthrough/one', name: 'one', component: WikiPageView, props: { slug: 'one' } },
  { path: '/walkthrough/twoc', name: 'twoc', component: WikiPageView, props: { slug: 'twoc' } },
  { path: '/walkthrough/twol', name: 'twol', component: WikiPageView, props: { slug: 'twol' } },
  { path: '/walkthrough/threec', name: 'threec', component: WikiPageView, props: { slug: 'threec' } },
  { path: '/walkthrough/threen', name: 'threen', component: WikiPageView, props: { slug: 'threen' } },
  { path: '/walkthrough/threel', name: 'threel', component: WikiPageView, props: { slug: 'threel' } },
  { path: '/walkthrough/four', name: 'four', component: WikiPageView, props: { slug: 'four' } },
  { path: '/walkthrough/hell', name: 'hell', component: WikiPageView, props: { slug: 'hell' } },
  { path: '/walkthrough/eden', name: 'eden', component: WikiPageView, props: { slug: 'eden' } },
  { path: '/treasure/walsta', name: 'walsta', component: WikiPageView, props: { slug: 'walsta' } },
  { path: '/treasure/gargastan', name: 'gargastan', component: WikiPageView, props: { slug: 'gargastan' } },
  { path: '/treasure/bacrum', name: 'bacrum', component: WikiPageView, props: { slug: 'bacrum' } },
  { path: '/treasure/unknown', name: 'unknown', component: WikiPageView, props: { slug: 'unknown' } },
  { path: '/report', name: 'report', component: ReportView },
  { path: '/characters', redirect: '/report' },
  { path: '/characters/:slug', name: 'character', component: CharacterView },
  { path: '/mystery', name: 'mystery', component: WikiPageView, props: { slug: 'mystery' } },
  { path: '/arena', name: 'arena', component: WikiPageView, props: { slug: 'arena' } },
  { path: '/tips', name: 'tips', component: WikiPageView, props: { slug: 'tips' } },
  { path: '/weapons', name: 'weapon', component: WikiPageView, props: { slug: 'weapon' } },
  { path: '/armor', name: 'armor', component: WikiPageView, props: { slug: 'armor' } },
  { path: '/items', name: 'item', component: WikiPageView, props: { slug: 'item' } },
  { path: '/magic', name: 'magic', component: WikiPageView, props: { slug: 'magic' } },
  { path: '/abilities', name: 'ability', component: WikiPageView, props: { slug: 'ability' } },
  { path: '/ogreshark', name: 'ogreshark', component: WikiPageView, props: { slug: 'ogreshark' } },
  { path: '/par', name: 'par', component: WikiPageView, props: { slug: 'par' } },
  { path: '/dojo', name: 'dojo', component: WikiPageView, props: { slug: 'dojo' } },
  { path: '/death', name: 'death', component: WikiPageView, props: { slug: 'death' } },
  { path: '/faq', name: 'faq', component: WikiPageView, props: { slug: 'faq' } },
  { path: '/community/battle-mechanics', name: 'battle-mechanics', component: WikiPageView, props: { slug: 'battle-mechanics' } },
  { path: '/community/recruitment', name: 'recruitment', component: WikiPageView, props: { slug: 'recruitment' } },
  { path: '/community/endings', name: 'endings', component: WikiPageView, props: { slug: 'endings' } },
  { path: '/community/hidden-items', name: 'hidden-items', component: WikiPageView, props: { slug: 'hidden-items' } },
];

// Support legacy .html bookmarks (e.g. /basic.html -> /academy/basic)
const legacyRedirects = [
  { path: '/index.html', redirect: '/' },
  {
    path: '/characters/:slug.html',
    redirect: (to) => `/characters/${to.params.slug}`,
  },
  ...Object.entries(SLUG_TO_ROUTE).map(([slug, target]) => ({
    path: `/${slug}.html`,
    redirect: target,
  })),
];

const router = createRouter({
  // Hash history keeps every route working on a plain static host or a local
  // file:// copy, with no server-side rewrite rules required.
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    ...wikiRoutes,
    ...legacyRedirects,
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 84 };
    }
    return { top: 0 };
  },
});

export default router;
