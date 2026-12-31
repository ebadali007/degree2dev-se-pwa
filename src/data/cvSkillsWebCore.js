export const CV_SKILLS_WEB_CORE = [
  {
    id: 'html5',
    name: 'HTML5 & Semantic Web',
    category: 'Core Web Markup',
    badge: 'Foundation Layer',
    tagline: 'Har web page ka skeleton, SEO structure, forms contract aur accessibility foundation.',
    smiuBridge: 'SEN304 (Web Engineering), SEN203 (HCI), ENG101 (Structure)',
    aboutSkill:
      'HTML5 (HyperText Markup Language 5) koi programming language nahi balkay ek **Structural Markup Language** hai jo browser aur search engines (Google, Screen Readers) ko batati hai ke page par kaunsi cheez Heading hai, kaunsi Navigation, kaunsa Main Article, aur kaunsa interactive Button/Form hai. React JSX aur WordPress PHP templates dono aakhir mein HTML5 hi browser ko bhejte hain!',
    whenWhyProjects: {
      kabUseHotaHai: 'Har web project ke 100% UI layer mein — bina HTML DOM ke browser screen par ek pixel bhi render nahi hota.',
      konSeProjectsMe: [
        'Marketing Landing Pages & Blogs (SEO + OpenGraph sharing previews)',
        'E-Commerce Product Pages (WooCommerce / Next.js Google rich snippets)',
        'SaaS Dashboards & Forms (Keyboard accessible tables, inputs & validation)',
        'PWAs (Mobile viewport meta, manifest link, iOS/Android web-app tags)',
      ],
      kyunUseHotaHai:
        'Agar har jagah `<div>` aur `<span>` lagaoge toh screen dikhegi lekin Google crawler ko page ki hierarchy samajh nahi aayegi (SEO drop!) aur blind/keyboard users Tab key se navigate nahi kar payenge.',
      kabUseNaKarein:
        'Native iOS/Android bina WebView apps ya raw CLI backends mein HTML use nahi hota — aur styling ya behavior kabhi HTML attributes (`bgcolor`, `onclick="..."`) mein mat likho; CSS aur JS alag rakho.',
    },
    codeStructure: {
      folderTree: `project-root/
├── index.html          # Entry HTML5 shell (head metadata + #root mount)
├── public/
│   └── manifest.json   # PWA icon & standalone app config linked in <head>
└── src/
    └── templates/      # Semantic HTML / JSX / PHP partial templates
        ├── Header.jsx  # <header> + <nav>
        ├── Main.jsx    # <main> + <section> + <article>
        └── Footer.jsx  # <footer>`,
      anatomyExplanation:
        'Har HTML5 document ke 2 bade hisse hote hain: `<head>` (invisible machine metadata: UTF-8 charset, mobile viewport, SEO title/description, OpenGraph tags, CSS/manifest links) aur `<body>` (visible semantic structure: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`). Browser upar se neeche parse karke DOM Tree banata hai.',
      codingElements: [
        {
          element: '<!DOCTYPE html> & <meta viewport>',
          syntax: '<!doctype html>\n<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
          whatItDoes: 'Browser ko Standards Mode mein rakhta hai aur mobile screen zoom bug rokta hai.',
          whenToUse: 'Har HTML entry file ke bilkul top par mandatory.',
          example: '<meta name="theme-color" content="#0f766e" />',
        },
        {
          element: 'Semantic Landmarks (<header>, <nav>, <main>, <article>, <footer>)',
          syntax: '<main><article><h1>Title</h1></article></main>',
          whatItDoes: 'Googlebot aur Screen Readers ko page ka main content vs sidebar/nav clearly batata hai.',
          whenToUse: 'Har page layout mein `<div>` soup ke bajaye.',
          example: '<nav aria-label="Primary Navigation">...</nav>',
        },
        {
          element: 'Heading Hierarchy (<h1> to <h6>)',
          syntax: '<h1>Page Title</h1> -> <h2>Section</h2> -> <h3>Card</h3>',
          whatItDoes: 'Content outline banata hai — har page par ek main `<h1>` aur bina level skip kiye headings.',
          whenToUse: 'Articles, product pages aur dashboards par SEO & accessibility ke liye.',
          example: '<h1>BS Software Engineering Guide</h1>',
        },
        {
          element: 'Accessible Forms (<form>, <label for>, <input type>, required)',
          syntax: '<label htmlFor="email">Email</label>\n<input id="email" type="email" required />',
          whatItDoes: 'Mobile par automatic email/number keyboard kholta hai aur native validation + screen reader binding deta hai.',
          whenToUse: 'Har login, checkout, aur contact form mein.',
          example: '<input type="tel" inputMode="numeric" autoComplete="tel" />',
        },
        {
          element: '<button type="button|submit"> vs <a href>',
          syntax: '<button type="button" onClick={save}>Save</button>\n<a href="/courses">Courses</a>',
          whatItDoes: 'Rule: Navigation = `<a>`, Action = `<button>`. Kabhi `<div onClick>` mat banao!',
          whenToUse: 'Har clickable element par — Tab aur Enter key automatically kaam karegi.',
          example: '<button type="submit">Place Order</button>',
        },
        {
          element: 'Media & Performance (<img loading="lazy" width height>, <picture>)',
          syntax: '<img src="hero.webp" alt="Product photo" width="600" height="400" loading="lazy" />',
          whatItDoes: 'Explicit width/height CLS layout jump rokta hai; `alt` SEO + blind users ke liye aur `loading="lazy"` speed bachata hai.',
          whenToUse: 'Har image aur icon par (below-the-fold images lazy, hero image eager!).',
          example: '<img src="banner.webp" alt="Eid Sale Banner" fetchPriority="high" />',
        },
      ],
    },
    story: {
      title: 'Kahani: `<div onClick>` Wali Website Jo Google Par Rank Hi Nahi Hui Aur Mobile Par Check-Out Button Tab Se Gayab Tha!',
      narrative:
        'Ek startup ne apni poori landing page aur checkout `<div>` aur `<span>` tags se banayi thi — `<h1>` ki jagah `<div class="big-text">`, `<button>` ki jagah `<div onClick={pay}>`, aur `<img>` par `alt=""` gayab! Result? (1) Google search par unka site rank nahi ho raha tha kyunki crawler ko headings aur main content ka pata hi nahi chala, (2) Keyboard ya mobile voice users checkout button click hi nahi kar sake! Jab Ebad ne sirf semantic HTML5 (`<main>`, `<h1>`, `<button>`, `<label>`, `width/height`, aur OpenGraph `<meta>` tags) lagaye, toh Lighthouse SEO & Accessibility score **54 se 99** par pahunch gaya!',
    },
    situations: [
      {
        situation: 'WhatsApp ya LinkedIn par apni website ka link share karte ho toh sirf blank URL dikhta hai — koi image ya title card nahi aata!',
        whyItHappens: '`<head>` mein OpenGraph (`og:title`, `og:description`, `og:image`) aur Twitter card meta tags missing hain.',
        howToHandle: 'Page ke `<head>` (ya Next.js `generateMetadata()`) mein exact absolute URL ke saath `og:*` meta tags add karo.',
        snippet: `<meta property="og:title" content="Degree2Dev — SMIU BS-SE Guide" />\n<meta property="og:description" content="42 Courses + CV Skills PWA" />\n<meta property="og:image" content="https://yoursite.com/preview.png" />`,
      },
      {
        situation: 'Form ke andar "Cancel" button dabane par poora form unexpectedly submit ho kar page reload kar raha hai!',
        whyItHappens: 'HTML `<form>` ke andar `<button>` ka default type `submit` hota hai!',
        howToHandle: 'Har non-submit button par hamesha explicitly `type="button"` likho!',
        snippet: `<form onSubmit={handleSave}>\n  <button type="button" onClick={onCancel}>Cancel</button>\n  <button type="submit">Save Order</button>\n</form>`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Production Semantic E-Commerce Product Card (HTML5 + a11y + CLS Safe)',
        language: 'html',
        explanation: 'Dekho ek clean accessible HTML5 product structure kaisa hota hai:',
        code: `<article class="product-card" aria-labelledby="prod-101">
  <a href="/products/kurta-black">
    <img
      src="/images/kurta.webp"
      alt="Black Cotton Embroidered Kurta"
      width="400"
      height="500"
      loading="lazy"
    />
  </a>
  <header>
    <h2 id="prod-101">Classic Black Kurta</h2>
    <p aria-label="Price 3500 Rupees">Rs. 3,500</p>
  </header>
  <footer>
    <button type="button" aria-label="Add Classic Black Kurta to cart">
      Add to Cart
    </button>
  </footer>
</article>`,
      },
    ],
    quiz: [
      {
        q: '`<form>` ke andar ek normal modal close ya filter button lagane par agar `type` attribute na likhein toh default kya hota hai?',
        options: ['`type="button"`', '`type="submit"` (form submit ho sakta hai!)', '`type="reset"`', 'Kuch nahi hota'],
        answerIndex: 1,
        explanation: 'HTML spec mein `<button>` inside `<form>` ka default type `submit` hota hai, isliye non-submit buttons par `type="button"` zaroori hai.',
      },
      {
        q: 'Page reload ke waqt images load hone par text neeche jump na kare (CLS = 0), iske liye HTML5 mein kya lagate hain?',
        options: ['`<blink>`', '`width` aur `height` attributes image par', 'Extra `<br>` tags', '`style="float:left"`'],
        answerIndex: 1,
        explanation: 'Width/height attributes browser ko image download hone se pehle hi exact aspect-ratio space reserve karne dete hain.',
      },
    ],
  },
  {
    id: 'css-tailwind',
    name: 'CSS3 (Flexbox / Grid) & Tailwind CSS',
    category: 'Core Web Markup',
    badge: 'Layout & Visual Engine',
    tagline: 'Box Model, Responsive Flexbox/Grid Layouts, Dark Mode, Animations aur Utility-First Tailwind speed.',
    smiuBridge: 'SEN203 (HCI Visual Hierarchy), MAT201 (Transform Matrices), SEN304 (Web Eng)',
    aboutSkill:
      'CSS3 browser ko batata hai HTML elements **kahan baithenge (Layout)** aur **kaise dikhenge (Design)**. **Tailwind CSS** koi alag language nahi — yeh CSS3 ke hi battle-tested utility classes (`flex`, `grid`, `gap-4`, `dark:bg-slate-900`) ka design-system wrapper hai jo production apps mein 5x fast development, consistent spacing aur tiny purged CSS bundle deta hai!',
    whenWhyProjects: {
      kabUseHotaHai: 'Har web UI mein — custom CSS variables/animations + Tailwind utility layout har modern React/Next/WordPress project ki jaan hai.',
      konSeProjectsMe: [
        'Responsive SaaS Analytics Dashboards (CSS Grid multi-column metrics + sticky sidebars)',
        'Mobile-First PWAs (Bottom safe-area nav, dark mode, smooth transitions — BolEnglish & Degree2Dev!)',
        'Custom WordPress & WooCommerce Themes (Tailwind or modern CSS Grid/Flexbox product grids)',
      ],
      kyunUseHotaHai:
        'Purane `float` aur `table` layouts mobile screens par toot jaate the. CSS Flexbox (1D row/column alignment) aur CSS Grid (2D dashboards/galleries) responsive screens effortless banate hain; Tailwind unused classes tree-shake karke final CSS sirf ~10KB rakhta hai.',
      kabUseNaKarein:
        'Email HTML templates (Gmail/Outlook modern Grid/Tailwind support nahi karte — wahan inline table CSS chalta hai), ya agar WordPress legacy theme mein Tailwind build pipeline add karna unnecessary ho toh clean vanilla CSS variables best hain.',
    },
    codeStructure: {
      folderTree: `src/
├── index.css             # @import "tailwindcss"; @theme tokens + custom keyframes
├── components/
│   ├── Card.jsx          # Utility classes: rounded-2xl border p-4
│   └── DashboardGrid.jsx # grid grid-cols-1 md:grid-cols-3 gap-4`,
      anatomyExplanation:
        'CSS Box Model har element ko 4 layers mein dekhta hai: `Content -> Padding -> Border -> Margin` (`box-sizing: border-box` lagane se width padding ke saath overflow nahi karti!). Tailwind v4 mein `@import "tailwindcss"` aur `@theme` tokens compile time par sirf wohi classes bundle karte hain jo tumne code mein use ki hain.',
      codingElements: [
        {
          element: 'Box Model & `box-sizing: border-box`',
          syntax: 'width: 100%; padding: 16px; border: 1px solid;',
          whatItDoes: 'Padding aur border ko element ki total width ke ANDAR rakhta hai taake horizontal scroll bug na aaye.',
          whenToUse: 'Global CSS reset mein (Tailwind automatically lagata hai).',
          example: '*, *::before, *::after { box-sizing: border-box; }',
        },
        {
          element: 'Flexbox (`flex`, `items-center`, `justify-between`, `gap-3`, `min-w-0`)',
          syntax: '<div className="flex items-center justify-between gap-3">',
          whatItDoes: '1-Dimensional alignment (horizontal navbar ya vertical stack). Tip: Flex child text truncate karne ke liye `min-w-0` lagana parta hai!',
          whenToUse: 'Headers, button rows, card badges, form rows.',
          example: 'className="flex flex-wrap items-center gap-2"',
        },
        {
          element: 'CSS Grid (`grid`, `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`)',
          syntax: '<div className="grid grid-cols-1 md:grid-cols-3 gap-4">',
          whatItDoes: '2-Dimensional rows + columns layout bina extra wrapper divs ke.',
          whenToUse: 'Analytics metric cards, Product galleries, Dashboard layouts.',
          example: 'grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));',
        },
        {
          element: 'Mobile-First Responsive Prefixes (`sm:`, `md:`, `lg:`)',
          syntax: 'className="p-3 sm:p-5 text-sm lg:text-base"',
          whatItDoes: 'Base class mobile (320px+) par lagti hai; `sm:` (640px+), `md:` (768px+), `lg:` (1024px+) upar override karti hain.',
          whenToUse: 'Har layout aur typography par taake mobile first perfect bane.',
          example: 'className="hidden lg:flex" // Mobile par hide, desktop par sidebar!',
        },
        {
          element: 'CSS Custom Properties (`--var`) & Dark Mode (`dark:`)',
          syntax: 'className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"',
          whatItDoes: 'Theme switching instant banata hai bina duplicate stylesheets ke.',
          whenToUse: 'Modern apps aur brand design systems mein.',
          example: ':root { --brand: #0f766e; }',
        },
        {
          element: 'Z-Index & Stacking Context + Sticky/Fixed',
          syntax: 'className="sticky top-0 z-30 backdrop-blur-md"',
          whatItDoes: 'Navbar ko scroll par upar chipkata hai aur modals ko baqi UI ke upar rakhta hai.',
          whenToUse: 'Headers, mobile bottom bars, dropdowns, modals.',
          example: 'fixed bottom-0 inset-x-0 z-40',
        },
      ],
    },
    story: {
      title: 'Kahani: Mobile Screen Par Horizontal Scrollbar Aur "Tailwind String Interpolation" Jo Live Build Mein Gayab Ho Gayi!',
      narrative:
        'Ebad ne ek baar Tailwind mein likha ``className={`bg-${color}-500`}`` — local dev mein chal gaya lekin production build mein button ka background white ho gaya! Kyun? Tailwind static scanner build time par poora class string dhoondhta hai — dynamic string concatenation nahi! Fix? Explicit mapping object `{ teal: "bg-teal-500", rose: "bg-rose-500" }` use karo! Doosra classic mobile bug: Flex row ke andar lamba URL ya code block `min-w-0` na hone ki wajah se poora mobile screen side mein push kar raha tha — `min-w-0 overflow-x-auto` lagate hi mobile layout lock ho gaya!',
    },
    situations: [
      {
        situation: 'Flexbox card ke andar lamba text `truncate` lagane ke baad bhi container ko screen se bahar push kar raha hai!',
        whyItHappens: 'Flex children ka default `min-width: auto` hota hai, toh woh content se chota shrink nahi hote.',
        howToHandle: 'Flex child par `min-w-0` add karo tab `truncate` / `overflow-hidden` kaam karega!',
        snippet: `<div className="flex items-center gap-3">\n  <div className="min-w-0 flex-1">\n    <p className="truncate font-bold">{veryLongTitle}</p>\n  </div>\n</div>`,
      },
      {
        situation: 'Tailwind dynamic color prop `bg-${color}-600` production `vite build` mein apply nahi ho raha.',
        whyItHappens: 'Tailwind CSS compiler runtime values nahi janta; woh source code mein complete literal class names scan karta hai.',
        howToHandle: 'Hamesha full class names ek static lookup object mein likho!',
        snippet: `const TONES = {\n  teal: "bg-teal-600 text-white",\n  amber: "bg-amber-500 text-slate-950",\n};`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Responsive Analytics Card Grid + Mobile Safe Flex Pattern',
        language: 'jsx',
        explanation: '1 column mobile -> 2 col tablet -> 4 col desktop + dark mode + safe truncation:',
        code: `<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {metrics.map((m) => (
    <article
      key={m.id}
      className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between gap-3"
    >
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-500 truncate">{m.label}</p>
        <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">{m.value}</p>
      </div>
      <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
        {m.delta}
      </span>
    </article>
  ))}
</section>`,
      },
    ],
    quiz: [
      {
        q: 'Tailwind CSS mein `className={`text-${color}-600`}` likhna kyun bug paida karta hai?',
        options: [
          'Tailwind v4 `text-` support nahi karta',
          'Tailwind build scanner ko complete literal class names chahiye hote hain, dynamic string concatenation compile mein purge ho jati hai',
          'Browser template literals nahi samajhta',
          'Dark mode break hota hai',
        ],
        answerIndex: 1,
        explanation: 'Complete class strings static object/ternary mein likhne se Tailwind compiler unhe CSS bundle mein include karta hai.',
      },
      {
        q: 'Flexbox child ke andar `truncate` kaam na kar raha ho aur layout screen se overflow ho raha ho toh kaunsi CSS property fix karti hai?',
        options: ['`min-w-0` (`min-width: 0`)', '`z-index: 999`', '`float: right`', '`display: inline`'],
        answerIndex: 0,
        explanation: 'Flex items ka default `min-width: auto` unhe content se chota shrink hone se rokta hai; `min-w-0` truncation allow karta hai.',
      },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+, Async & Event Loop)',
    category: 'Programming Language',
    badge: 'Web Core Language',
    tagline: 'Browser aur Node.js ka engine: Scope, Closures, Array Pipelines, Promises, Async/Await & Event Loop.',
    smiuBridge: 'CSC103 (PF), CSC102 (DSA), CSC202 (OS Event Loop), SEN304 (Web Eng)',
    aboutSkill:
      'JavaScript web ki eklauti native browser programming language hai jo static HTML/CSS ko **Interactive Application** banati hai (aur Node.js ke zariye backend/build tools bhi chalati hai). React, Next.js aur TypeScript sab upar se JavaScript hi hain! Agar tumhe JS ka Execution Context, Closures, Reference Immutability aur Event Loop (Call Stack vs Microtask Queue vs Macrotask Queue) clear hai, toh koi JS interview tumhe hila nahi sakta.',
    whenWhyProjects: {
      kabUseHotaHai: 'Har interactive frontend behavior, browser APIs (Service Workers, Fetch, Storage), Node scripts aur modern full-stack logic mein.',
      konSeProjectsMe: [
        'Single Page Apps & Interactive PWAs (BolEnglish, Degree2Dev — offline state, search, drills)',
        'Analytics Dashboards (Filtering, grouping, reducing API datasets)',
        'WordPress Custom Interactive Features (AJAX live search, cart drawers, WooCommerce qty updates)',
      ],
      kyunUseHotaHai:
        'Bina JS ke page reload kiye bina UI update nahi ho sakta. Non-blocking async I/O (`fetch` + Promises) UI ko freeze kiye bina multiple API calls ek saath chalata hai.',
      kabUseNaKarein:
        'Heavy CPU number-crunching/ML training (Python/Rust/C++ better), ya jab team/project bada ho aur type bugs badh rahe hon toh plain JS ke bajaye **TypeScript** use karo!',
    },
    codeStructure: {
      folderTree: `src/
├── utils/
│   ├── formatters.js   # Pure functions (no side effects!)
│   ├── apiClient.js    # Async fetch + error handling wrappers
│   └── srs.js          # Domain algorithms
├── hooks/              # Closures & React lifecycle logic
└── main.jsx            # Module graph entry point (ES Modules import/export)`,
      anatomyExplanation:
        'Modern JS ES Modules (`import`/`export`) mein chalta hai. Engine (V8) mein 2 main jagah hoti hain: **Memory Heap** (objects/arrays allocate hote hain) aur **Call Stack** (ek time par 1 line chalti hai). Jab `fetch()` ya `setTimeout()` aata hai, toh Browser Web APIs usay handle karti hain aur completion par callback **Microtask Queue** (Promises `.then`/`await` — HIGH priority!) ya **Task Queue** (`setTimeout`) mein dalti hain. Event Loop stack khali hote hi pehle Microtasks drain karta hai!',
      codingElements: [
        {
          element: '`const` vs `let` (Block Scope & TDZ)',
          syntax: 'const taxRate = 0.17; let total = 0;',
          whatItDoes: '`const` reassignment rokta hai (default choice!); `let` tab jab value reassign ho. `var` avoid karo kyunki woh function-scoped leak karta hai.',
          whenToUse: 'Har variable declaration mein — 90% `const`, 10% `let`.',
          example: 'const items = []; items.push("x"); // Allowed because reference same hai!',
        },
        {
          element: 'Destructuring, Spread (`...`) & Optional Chaining (`?.` / `??`)',
          syntax: 'const { name = "Guest" } = user ?? {};\nconst next = [...list, newItem];',
          whatItDoes: 'Clean data extraction, immutable copies (React!), aur null-safe property access.',
          whenToUse: 'API responses read karte waqt aur React state updates mein.',
          example: 'const city = order?.shipping?.city ?? "Karachi";',
        },
        {
          element: 'Higher-Order Array Methods (`map`, `filter`, `reduce`, `some`)',
          syntax: 'const paidTotal = orders.filter(o => o.paid).reduce((s, o) => s + o.total, 0);',
          whatItDoes: 'Declarative data pipelines without messy `for` loop index counters.',
          whenToUse: 'Lists render karne (`map`), search/filters (`filter`), totals/grouping (`reduce`).',
          example: 'const names = users.map((u) => u.name);',
        },
        {
          element: 'Closures & Lexical Scope',
          syntax: 'function makeCounter() { let n = 0; return () => ++n; }',
          whatItDoes: 'Inner function apni outer function ke variables ko yaad rakhta hai even after outer returns (Debounce, React Hooks, Private state!).',
          whenToUse: 'Debouncers, memoizers, event handlers, custom hooks.',
          example: 'const debounce = (fn, ms) => { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), ms); }; };',
        },
        {
          element: '`async / await` + `Promise.all` + `try/catch`',
          syntax: 'const [users, stats] = await Promise.all([fetchUsers(), fetchStats()]);',
          whatItDoes: 'Sequential ke bajaye parallel network calls chalana aur async errors cleanly pakarna.',
          whenToUse: 'Jab do API calls ek doosre par depend na karti hon (`Promise.all` speed 2x kar deta hai!).',
          example: 'try { const res = await fetch(url); if (!res.ok) throw new Error(res.status); } catch (e) {}',
        },
        {
          element: 'Event Delegation (`e.target.closest(...)`)',
          syntax: 'listEl.addEventListener("click", (e) => { const btn = e.target.closest("[data-id]"); });',
          whatItDoes: '1,000 list buttons par 1,000 listeners lagane ke bajaye parent par 1 listener lagana (WordPress/Vanilla JS speed!).',
          whenToUse: 'WordPress/Vanilla JS dynamic AJAX tables aur lists mein.',
          example: 'if (!btn) return; addToCart(btn.dataset.id);',
        },
      ],
    },
    story: {
      title: 'Kahani: `for (var i = 0; i < 3; i++)` Aur Sequential `await` Jisne Page Load 3x Slow Kar Diya!',
      narrative:
        'Do real bugs jin par interviewers sabse zyada test karte hain:\n1) WordPress theme script mein dev ne 5 buttons par `for (var i=0; i<5; i++) { btn[i].onclick = () => alert(i); }` lagaya — har button click karne par `"5"` alert ho raha tha! Kyun? `var` ek hi shared function-scoped variable tha aur click tak loop 5 par pahunch chuka tha! `let i` (block-scoped closure per iteration!) lagate hi har button apna exact index yaad rakhne laga.\n2) Dashboard par dev ne 3 independent APIs par 3 alag `await` line-by-line lagaye (`await getRevenue(); await getUsers(); await getOrders();`) — total time = 1s + 1s + 1s = **3 seconds**! Jab `await Promise.all([...])` lagaya toh teeno parallel chali aur dashboard **1 second** mein load ho gaya!',
    },
    situations: [
      {
        situation: 'Search input par har keystroke ("r", "re", "rea", "reac", "react") par API call ja rahi hai aur purana result naye ko overwrite kar raha hai!',
        whyItHappens: 'No debouncing aur network arrival order unpredictable hoti hai.',
        howToHandle: 'Closure-based **Debounce (300ms)** + `AbortController` lagao!',
        snippet: `function debounce(fn, delay = 300) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}`,
      },
      {
        situation: 'Output order question in interview: `console.log(1); setTimeout(() => log(2), 0); Promise.resolve().then(() => log(3)); console.log(4);`',
        whyItHappens: 'Call Stack vs Microtask Queue vs Macrotask Queue priority!',
        howToHandle: 'Sync pehle chalta hai (`1`, `4`), phir Microtask Promise (`3`), aur sabse aakhir mein Macrotask `setTimeout` (`2`) -> Output: `1, 4, 3, 2`!',
        snippet: `// 1. Synchronous Call Stack: 1, 4\n// 2. Microtask Queue (Promises): 3\n// 3. Macrotask Queue (setTimeout): 2`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Parallel `Promise.allSettled` Dashboard Loader (Partial Failure Safe)',
        language: 'javascript',
        explanation: 'Agar dashboard par 3 widgets mein se 1 API fail ho jaye, toh baqi 2 widgets crash na hon — `Promise.allSettled` use karo:',
        code: `async function loadDashboardWidgets() {
  const results = await Promise.allSettled([
    fetch("/api/sales").then((r) => r.json()),
    fetch("/api/users").then((r) => r.json()),
    fetch("/api/alerts").then((r) => r.json()),
  ]);

  return {
    sales: results[0].status === "fulfilled" ? results[0].value : null,
    users: results[1].status === "fulfilled" ? results[1].value : null,
    alerts: results[2].status === "fulfilled" ? results[2].value : [],
  };
}`,
      },
    ],
    quiz: [
      {
        q: '`console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C")); console.log("D");` ka exact output kya hoga?',
        options: ['A, B, C, D', 'A, D, B, C', 'A, D, C, B', 'C, A, D, B'],
        answerIndex: 2,
        explanation: 'Synchronous logs (`A`, `D`) ke baad Event Loop pehle Microtask Queue (`Promise -> C`) drain karta hai, phir Macrotask (`setTimeout -> B`).',
      },
      {
        q: 'Agar 3 independent APIs fetch karni hon aur ek fail ho jaye tab bhi baqi 2 ka data UI mein dikhana ho, toh kaunsa method best hai?',
        options: ['Sequential `await`', '`Promise.all()`', '`Promise.allSettled()`', '`setInterval()`'],
        answerIndex: 2,
        explanation: '`Promise.all` ek rejection par poora fail ho jata hai, jabke `Promise.allSettled` har promise ka `{status, value/reason}` deta hai.',
      },
    ],
  },
];
