import { CV_SKILLS_WEB_CORE } from './cvSkillsWebCore.js';
import { CV_SKILLS_REACT_TS_NEXT } from './cvSkillsReactTsNext.js';
import { CV_SKILLS_BACKEND_CMS_AI } from './cvSkillsBackendCmsAi.js';
import { CV_SKILLS_PYTHON_JAVA_NODE } from './cvSkillsPythonJavaNode.js';

export const ALL_CV_SKILLS = [
  ...CV_SKILLS_WEB_CORE,
  ...CV_SKILLS_REACT_TS_NEXT,
  ...CV_SKILLS_BACKEND_CMS_AI,
  ...CV_SKILLS_PYTHON_JAVA_NODE,
];

export const CV_PROJECTS_DEFENSE = [
  {
    id: 'analytics-dashboard',
    title: 'Web Application & Analytics Dashboard',
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    starSummary:
      'Situation: Client/stakeholders ko business KPIs aur raw API datasets track karne ke liye unified responsive interface chahiye tha. Task: Fast, type-safe interactive dashboard banana. Action: React + TypeScript interfaces, Tailwind CSS responsive Grid layout, debounced filtering, Memoized chart data transformations aur AbortController error-resilient REST integration build ki. Result: Zero type crashes, smooth mobile/desktop UX aur clean maintainable component architecture.',
    likelyQuestions: [
      {
        q: 'Is dashboard mein heavy API data aur filters lagane par performance slow hone se kaise bachaya?',
        a: 'Lookup Maps (`O(1)` vs nested `.find()` `O(n^2)`), `useMemo` derived aggregations, debounced search inputs, aur `AbortController` se stale concurrent requests cancel kiye.',
      },
      {
        q: 'TypeScript ne is project mein kya actual fayda diya?',
        a: 'API response shapes aur chart props ko strict `interface` + Discriminated Unions (`loading | error | success`) mein lock kiya, jisse missing fields aur undefined runtime crashes build-time par hi ruk gaye.',
      },
    ],
  },
  {
    id: 'woocommerce-platform',
    title: 'Custom WordPress & WooCommerce Platform',
    stack: ['WordPress', 'WooCommerce', 'PHP', 'JavaScript', 'CSS3'],
    starSummary:
      'Situation: Standard off-the-shelf themes bloated plugins ki wajah se slow thin aur custom client branding/checkout fit nahi kar rahi thin. Task: Fast, mobile-first custom WooCommerce store banana. Action: Custom PHP template overrides, Nonce-protected AJAX live search, payment gateway integration, CSS Grid/Flexbox responsive UI, `no_found_rows` optimized queries aur technical SEO apply kiya. Result: Fast page speed, smooth mobile checkout aur reliable production storefront.',
    likelyQuestions: [
      {
        q: 'WordPress/WooCommerce site ki speed aur security kaise ensure ki?',
        a: 'Minimal plugins, custom theme partials, deferred scripts, WebP images, `WP_Query` with `no_found_rows => true` + `wp_reset_postdata()`, aur security ke liye `check_ajax_referer` nonces, `esc_html/esc_url` escaping aur `$wpdb->prepare`.',
      },
      {
        q: 'AJAX Search mein race condition aur security kaise handle ki?',
        a: 'Frontend par 300ms debounce + input sanitization, aur backend `wp_ajax` par nonce verification, minimum length guard aur escaped JSON response.',
      },
    ],
  },
  {
    id: 'pwa-flagships',
    title: 'BolEnglish & Degree2Dev — Offline-First PWAs',
    stack: ['React 18', 'Vite 6', 'Tailwind CSS v4', 'Service Worker', 'localStorage SRS'],
    starSummary:
      'Situation: Pakistani students/beginners ko mobile-first, load-shedding/offline-friendly structured learning platforms chahiye the. Task: Installable zero-login PWAs banana jo ek baar open hone ke baad bina internet ke poora content aur progress tracking chalayein. Action: Custom Vite build-time Service Worker precache plugin, Web App Manifest, custom Spaced Repetition System (`SRS`), modular data architecture aur accessible mobile bottom navigation build ki. Result: Mobile Home-Screen installable apps jo 100% offline kaam karti hain aur portfolio/GitHub showcase ke liye ready hain.',
    likelyQuestions: [
      {
        q: 'Service Worker ko GitHub Pages/Vercel subpaths par 100% offline kaise chalaya?',
        a: 'Vite `base: "./"` relative paths aur ek custom `closeBundle` Rollup/Vite plugin likha jo `dist/` ke saare hashed JS/CSS/icon assets ko dynamically `sw.js` `PRECACHE_URLS` mein inject karta hai with cache-busting versioning.',
      },
      {
        q: 'Bina backend login ke progress aur SRS flashcards kaise persist hoti hain?',
        a: 'Versioned `localStorage` state schema with graceful fallback parsing, aur Spaced Repetition box-interval scheduler (`[0, 1, 3, 7, 14, 30]` days) jo due cards locally compute karta hai.',
      },
    ],
  },
];
