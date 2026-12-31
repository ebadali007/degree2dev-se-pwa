export const SKILLS_DEEP_1 = {
  html5: {
    whyInvented:
      '1990s mein documents sirf visual font-tags (`<font size="5">`, `<b>`) mein likhe jaate the — search engines, mobile phones aur screen readers ko pata hi nahi chalta tha ke kaunsa text page title hai aur kaunsa sidebar! HTML5 ne Semantic Structure + Native Browser Forms/APIs standard banaye.',
    underTheHood:
      'Browser raw HTML bytes ko UTF-8 characters -> Tokens -> Nodes -> **DOM Tree** mein parse karta hai. Isi DOM tree ke parallel browser ek **Accessibility Tree (AOM)** banata hai jo Screen Readers aur Search Crawlers read karte hain! `<div onClick>` AOM mein dead text hota hai (no focus, no Enter key, no role); native `<button>` AOM mein `role="button"`, `focusable`, `Enter/Space` activation automatically deta hai!',
    stepByStepTrace: `HTML Bytes -> Tokenizer -> DOM Tree ──▶ Accessibility Tree (Roles: navigation, main, button)
                                  └──▶ Googlebot / OpenGraph Social Card Parser`,
    concepts: [
      {
        name: 'DOM Tree vs Accessibility Tree (Why `<button>` Beats `<div onClick>`)',
        mentalModel: 'Plastic ka nakli darwaza paint kar dena (`div`) vs asli hinge aur handle wala darwaza (`button`).',
        howItWorks:
          'Native HTML interactive tags keyboard tab-order, focus ring, disabled attribute state, aur assistive announcements bina 1 line JS likhe browser ke C++ engine se free mein dete hain.',
        exampleTrace: '<button type="button" disabled={isLoading}> -> automatically unclickable & Tab-skipped!',
      },
      {
        name: 'Parser-Blocking `<script>` vs `defer` vs `type="module"`',
        mentalModel: 'Synchronous `<script>` HTML parhne wale builder ko rok deta hai jab tak JS download aur run na ho jaye.',
        howItWorks:
          '`defer` aur ES `<script type="module">` background mein parallel download hote hain aur HTML parsing complete hone ke baad DOM ready order mein execute hote hain — LCP milliseconds/seconds faster ho jata hai!',
        exampleTrace: 'Vite builds `<script type="module" src="./assets/index.js">` -> non-blocking parse!',
      },
    ],
    misconceptions: [
      {
        myth: 'React mein sab kuch `<div>` se banana modern style hai.',
        truth: 'React fragments (`<>`) aur semantic tags (`<main>`, `<section>`, `<article>`, `<nav>`, `<button>`) SEO, accessibility aur clean layout debugging ke liye mandatory hain.',
      },
    ],
  },
  'css-tailwind': {
    whyInvented:
      'Hand-written global CSS mein `.card .title` specificity wars, dead unused CSS bloat (500KB!), aur `float`/`clearfix` layout hacks har project ko fragile banate the. Modern CSS3 (Flexbox/Grid/Custom Properties) + Utility-First Tailwind ne predictable deterministic layouts aur purged tiny stylesheets diye.',
    underTheHood:
      'CSS **Cascade & Specificity** (`Inline 1000` > `ID 100` > `Class/Attr 10` > `Tag 1`) decide karti hai kaunsa rule jeetega. Tailwind har utility class ko **single-class specificity `(0,1,0)`** par rakhta hai taake specificity fights zero ho jayein, aur Tailwind v4 Rust/Oxide scanner tumhari source files scan karke sirf used classes (~9KB gzipped!) output karta hai! Browser layout step par Flexbox 1D axis distribute karta hai aur Grid 2D explicit tracks calculate karta hai.',
    stepByStepTrace: `Source JSX ("flex p-4 dark:bg-slate-900")
  ──▶ Tailwind Scanner finds exact static class tokens
  ──▶ Generates tiny single-specificity CSS (.p-4 { padding: 1rem })
  ──▶ Browser builds CSSOM -> Layout (Grid/Flex) -> GPU Composite!`,
    concepts: [
      {
        name: 'Stacking Context (`z-index`) & Containing Blocks',
        mentalModel: 'Agar Parent ka `z-index: 1` hai aur tum Child par `z-index: 99999` lagao, toh bhi woh Parent ke sibling `z-index: 2` ke PEECHE rahega!',
        howItWorks:
          '`position: relative + z-index`, `opacity < 1`, ya `transform` naya **Stacking Context** create karte hain. Child ka `z-index` sirf uske parent ke local context ke andar compare hota hai, poore page ke upar nahi! Modals hamesha root par ya higher context mein render karne chahiye.',
        exampleTrace: 'Navbar had `opacity: 0.99` -> trapped dropdown modal underneath next section -> move Modal to top root!',
      },
      {
        name: 'Flexbox `min-width: auto` Trap & Grid `minmax(0, 1fr)`',
        mentalModel: 'Grid aur Flex items default minimum content width se chote shrink hone se mana kar dete hain!',
        howItWorks:
          'Agar Flex child mein lamba URL ya code block ho toh `min-w-0` (`min-width: 0`) lagaye bina `truncate` ya `overflow-x-auto` kaam nahi karta. CSS Grid mein `1fr` ka asli matlab `minmax(auto, 1fr)` hota hai — overflow rokne ke liye `minmax(0, 1fr)` use karo!',
        exampleTrace: 'In `AppShell`: `<main className="flex-1 min-w-0">` prevents code blocks from stretching mobile width!',
      },
    ],
    misconceptions: [
      {
        myth: 'Tailwind CSS inline `style=""` likhne jaisa messy hota hai.',
        truth: 'Inline styles mein hover/focus/dark/media-queries, design tokens (`p-4` scale), aur shared purged CSS rules nahi hote — Tailwind structured design-system tokens enforce karta hai.',
      },
    ],
  },
  javascript: {
    whyInvented:
      '1995 mein Netscape ko static HTML pages par client-side validation aur dynamic UI reactions chahiye the. JavaScript Browser Web APIs ke saath single-threaded non-blocking Event Loop concurrency model mein evolve hui.',
    underTheHood:
      'Chrome **V8 Engine** JS ko pehle **Ignition Bytecode** mein parse karta hai aur hot loops ko **TurboFan JIT Machine Code** mein compile karta hai (Objects ke **Hidden Classes / Shapes** track karke `O(1)` property offset memory access deta hai!). Concurrency ke liye V8 Call Stack + **Heap** akela chalta hai, jabke **Browser Web APIs** (`fetch`, `setTimeout`, DOM events) background mein run ho kar callbacks **Microtask Queue** (Promises — drains completely after EVERY sync task!) aur **Macrotask Queue** (`setTimeout`, clicks — 1 task per tick!) mein dalti hain!',
    stepByStepTrace: `[Call Stack (Sync)] ─(empty)─▶ [Drain ALL Microtasks: Promise.then/await]
         ▲                                       │
         │                                       ▼
         └──── [Pick 1 Macrotask: setTimeout / Click] ─▶ [Browser Repaint if 16.6ms]`,
    concepts: [
      {
        name: 'Lexical Closures & Scope Chain in RAM',
        mentalModel: 'Function jab paida hota hai toh apni aas-paas ki variables ka ek chota backpack (Closure) baandh kar saath le jata hai.',
        howItWorks:
          'Normally function return hote hi uska Stack Frame destroy hota hai — lekin agar inner returned function outer variable refer kare (`let timer`), toh JS engine us variable ko Stack se Heap Closure Environment mein preserve rakhta hai jab tak inner function alive ho (yahi `debounce`, private variables aur React Hooks state chalata hai — aur uncleaned listeners mein Memory Leak bhi isi se hota hai!).',
        exampleTrace: 'const makeAdder = (x) => (y) => x + y; // `x` lives in Closure Heap for returned function!',
      },
      {
        name: 'Prototypal Chain & `this` Binding Rules',
        mentalModel: 'Agar object mein `.map()` nahi mila toh JS uske `__proto__` (`Array.prototype`) par dhoondhta hai jab tak `null` na aa jaye.',
        howItWorks:
          'Regular `function()` mein `this` call-site par decide hota hai (`obj.fn()` -> `this = obj`; extracted `const f = obj.fn; f()` -> `this = undefined`!). Arrow function `() => {}` apna `this` nahi banata — woh lexical parent scope se borrow karta hai!',
        exampleTrace: 'Callback mein `this` lose hone se bachne ke liye Arrow functions ya explicit arguments use karo.',
      },
    ],
    misconceptions: [
      {
        myth: '`async/await` JavaScript ko multi-threaded bana deta hai.',
        truth: '`async/await` sirf Promises ke upar clean syntax sugar hai — `await` current async function ko pause karke continuation Microtask Queue mein schedule karta hai; heavy CPU loop abhi bhi single main thread block karega!',
      },
    ],
  },
  typescript: {
    whyInvented:
      'Large JS codebases mein refactoring blindfolded chalne jaisa hota tha — ek API field rename ya missing `null` check sirf production users ke samne runtime par crash hota tha. TypeScript ne zero-runtime-cost Static Structural Type Checking add ki.',
    underTheHood:
      'TypeScript 2 key systems par chalta hai: **1) Structural Type System (Duck Typing):** Java/C# ki tarah nominal class name nahi, balkay object ka **Shape** check hota hai (`{ x, y }` matches `Point2D`). **2) Type Erasure:** `tsc` / esbuild compile karte waqt 100% `interface`, `type`, `as`, aur `<T>` generics **delete** kar deta hai! Matlab runtime par TS types ZERO validation karte hain — agar backend API galat JSON bheje toh TypeScript runtime par nahi rok sakta unless Zod/runtime guard lagao!',
    stepByStepTrace: `Source (.ts): interface User { id: number }  function f(u: User) { return u.id; }
       │  (Compile-time Type Checker verifies shapes + Type Erasure!)
       ▼
Output (.js): function f(u) { return u.id; }   // ZERO type overhead at runtime!`,
    concepts: [
      {
        name: 'Structural Typing vs Runtime Reality (The External API Boundary)',
        mentalModel: 'TypeScript sirf blueprint checker hai — jab truck (external REST API) bahar se maal laye toh gate par runtime check (`Zod` / `typeof`) zaroor lagao!',
        howItWorks:
          '`res.json() as User` TypeScript ko chup karwa deta hai (unsafe type assertion!), lekin server null bheje toh runtime phir crash hoga. True safety: TypeScript for internal code + runtime boundary validation (`if (!Array.isArray(d.items))`) for untrusted external APIs.',
        exampleTrace: 'Parse external API JSON safely -> inside app, TS guarantees shape everywhere!',
      },
      {
        name: 'Discriminated Unions & Control-Flow Narrowing',
        mentalModel: 'Har variant par ek clear label badge (`kind: "loading" | "error" | "ok"`) lagana.',
        howItWorks:
          'Shared literal discriminant property (`status`) check karte hi TypeScript control-flow graph baqi impossible properties ko eliminate karke exact payload properties unlock karta hai.',
        exampleTrace: 'case "error": TS knows `state.message` exists and `state.data` does NOT!',
      },
    ],
    misconceptions: [
      {
        myth: 'TypeScript lagane se runtime par API responses automatically validate ho jaate hain.',
        truth: 'Type Erasure ki wajah se runtime par sirf plain JS chalti hai; external APIs/forms ke liye runtime parsing/guards zaroori hain.',
      },
    ],
  },
  react: {
    whyInvented:
      'jQuery/Vanilla DOM apps mein UI state DOM attributes aur scattered event listeners mein phansi hoti thi — jab app badi hoti, ek state change ke baad 5 jagah manual DOM sync bhoolne se UI corrupt ho jati thi. React ne declarative `UI = f(state)` model diya.',
    underTheHood:
      'React **Fiber Architecture** par chalta hai (React 16+): JSX compile hokar plain JS descriptor objects (`React.createElement`) banta hai. Fiber har component ko linked-list node (`child`, `sibling`, `return`, `alternate`) mein convert karta hai taake rendering pause/prioritize ho sake (**Concurrent Time-Slicing**). **Double Buffering:** React screen par dikh rahi `current` tree ko chhere bina memory mein `workInProgress` tree par $O(n)$ heuristics (`same type?` + `stable key?`) se diff flags lagata hai, phir synchronous **Commit Phase** mein DOM patch karke pointers swap kar deta hai!',
    stepByStepTrace: `Component Fiber Node:
  ├─ alternate ──▶ current / workInProgress twin
  ├─ memoizedState ──▶ [Hook 0: useState] ─▶ [Hook 1: useEffect] ─▶ [Hook 2: useMemo]
  └─ child / sibling ──▶ Next Fiber in O(n) reconciliation pass`,
    concepts: [
      {
        name: 'WHY Hooks Cannot Be Inside `if` Conditions (Singly Linked List!)',
        mentalModel: 'React tumhare variables ka naam (`count`, `query`) nahi jaanta — woh sirf yaad rakhta hai "Pehla call slot 0, doosra slot 1, teesra slot 2"!',
        howItWorks:
          'Component ke saare hooks `fiber.memoizedState` ke andar ek singly linked list mein order se store hote hain. Agar render #1 mein 3 hooks chale aur render #2 mein kisi `if` ne Hook #1 skip kar diya, toh Hook #2 ghalti se Hook #1 ka state pointer read karke poora component corrupt kar dega!',
        exampleTrace: 'Render 1: [0: query, 1: effect, 2: open] | If skipped 1 -> `open` reads `effect` object -> CRASH!',
      },
      {
        name: 'Object.is() Reference Bailout & Stale Closures',
        mentalModel: 'Agar tum same Array push karke wapas `setItems(items)` do, toh React `Object.is(oldArr, newArr) === true` dekh kar re-render SKIP kar dega!',
        howItWorks:
          'React shallow reference identity (`Object.is`) check karta hai performance ke liye (`O(1)` comparison instead of deep scanning huge objects!). Isi tarah `setTimeout` ya event callback purane render ke closure values capture rakhta hai — `setCount(c => c + 1)` hamesha latest committed queue value padhta hai.',
        exampleTrace: 'Bad: `items.push(x); setItems(items);` (Ignored!) | Good: `setItems(prev => [...prev, x]);`',
      },
    ],
    misconceptions: [
      {
        myth: 'Virtual DOM hamesha raw DOM se fast hota hai.',
        truth: 'Virtual DOM diffing khud CPU cost rakhti hai; uska asli superpower **Declarative Maintainability + Batched Minimal DOM Reflows** hai without manual spaghetti DOM queries.',
      },
    ],
  },
  nextjs: {
    whyInvented:
      'Client-Side React SPAs ko empty HTML shell `<div id="root"></div>` ki wajah se slow First Paint, poor dynamic SEO, aur backend API waterfall problems face karne parte the. Next.js App Router React Server Components, Streaming SSR aur Edge Caching ko ek unified full-stack model mein laata hai.',
    underTheHood:
      'Next.js App Router 2 worlds split karta hai: **Server Components (RSC)** server par run hokar DB/files read karte hain aur browser ko zero bundle JS bhejte hain — output ek special streaming **Flight Payload** format mein serialize hota hai jisme Server HTML/tree + Client Component (`"use client"`) chunk pointers aur serializable props hote hain! **Streaming SSR + Selective Hydration** React `<Suspense>` boundaries par pehle shell stream karta hai aur user jis button par pehle click kare React usi component ko prioritize karke hydrate karta hai!',
    stepByStepTrace: `Browser Request -> Next.js Server:
  1. Immediately streams Shell HTML + <Suspense> fallbacks (Fast TTFB & LCP!)
  2. Async Server Components resolve DB -> stream Flight Payload chunks
  3. Browser paints progressively + Selectively hydrates clicked Client islands!`,
    concepts: [
      {
        name: 'RSC Serialization Boundary & Client Wrapper Pattern',
        mentalModel: 'Server Component aur Client Component ke beech ek network border hai — border paar sirf JSON-serializable data jaa sakta hai, functions ya DB connections nahi!',
        howItWorks:
          'Server Component Client Component ko `<ClientModal onClose={fn} />` raw function pass nahi kar sakta (unless Server Action `"use server"` ho!). Lekin Client Component (`ThemeProvider`) ke `children` prop mein tum Server Component render output pass kar sakte ho kyunki `children` already Flight tree mein serialize ho chuka hota hai!',
        exampleTrace: '<ThemeProvider><HeavyServerMarkdownArticle /></ThemeProvider> -> Article ships 0KB JS to browser!',
      },
      {
        name: 'Data Cache, Request Memoization & Full-Route Cache (ISR)',
        mentalModel: 'Agar Navbar aur Main Page dono `fetch("/api/user")` call karein, Next.js ek hi request mein usay deduplicate kar deta hai.',
        howItWorks:
          'Next.js mein per-request `fetch` deduplication (same render pass mein duplicate calls skip), persistent Data Cache (`revalidate: 60` ISR stale-while-revalidate), aur On-Demand invalidation (`revalidatePath` / `revalidateTag`) built-in hote hain.',
        exampleTrace: 'WordPress webhook hits `/api/revalidate` -> `revalidateTag("products")` updates CDN cache in <1s!',
      },
    ],
    misconceptions: [
      {
        myth: 'Client Component (`"use client"`) sirf browser mein render hota hai, server par nahi.',
        truth: 'Initial page load par `"use client"` components BHI SSR HTML generate karne ke liye server par ek baar run hote hain (isliye `window`/`localStorage` direct render mein crash ya hydration mismatch karta hai!).',
      },
    ],
  },
  php: {
    whyInvented:
      '1994 mein Rasmus Lerdorf ne static HTML pages mein dynamic server logic (forms, DB templates) embed karne ke liye PHP banaya. Modern PHP 8+ ne weak PHP 5 scripts ko strict-typed, JIT-accelerated, high-performance backend engine mein transform kar diya.',
    underTheHood:
      'PHP **Shared-Nothing Process Model** par chalta hai: **PHP-FPM** master process **OPcache** shared memory mein pre-compiled Zend Bytecode hold karta hai (taake har request par `.php` files parse na hon!) aur Linux Copy-on-Write forked workers ko requests assign karta hai. Har variable ek 16-byte **`zval`** struct hai jo **Copy-on-Write (CoW)** use karta hai: `$b = $largeArray` RAM copy nahi karta jab tak `$b` modify na ho! Request finish hote hi poora request heap arena reset ho jata hai (zero cross-request memory leaks!).',
    stepByStepTrace: `HTTP Request -> Nginx -> PHP-FPM Worker
  └─ Loads precompiled bytecode from Shared OPcache RAM (0 disk parse!)
  └─ Zend Engine executes zvals (Copy-on-Write arrays) -> PDO SQL -> Output HTML/JSON
  └─ Request ends -> Request Arena Memory wiped cleanly!`,
    concepts: [
      {
        name: 'Zend Engine `zval`, Copy-on-Write & OPcache',
        mentalModel: 'PHP har request ke baad apni poori desk saaf kar deta hai — ek user ka error ya memory leak agle user ko affect nahi karta!',
        howItWorks:
          'Long-lived Node/Java servers mein ek global array leak poora server crash kar sakta hai. PHP-FPM worker request boundary par memory clean karta hai aur OPcache bytecode RAM mein share rakh kar PHP 8 ko fast TTFB deta hai.',
        exampleTrace: 'Passing a 10MB array by value in PHP costs 0 extra RAM until you actually mutate a key (CoW)!',
      },
      {
        name: 'Output Buffering & "Headers Already Sent" Lifecycle',
        mentalModel: 'HTTP response mein Headers HAMESHA Body se pehle aate hain — ek single HTML space echo hone ke baad tum wapas Headers edit nahi kar sakte!',
        howItWorks:
          'Jaise hi PHP ek space, BOM character ya `echo` bhejta hai, server HTTP Headers flush kar deta hai. Uske baad `header("Location: ...")` ya `setcookie()` fail ho jata hai — isliye JSON endpoints aur logic top par aur pure PHP files bina closing `?>` ke likhte hain.',
        exampleTrace: 'Pure class/API file ends cleanly without `?>` so accidental trailing newline never breaks headers!',
      },
    ],
    misconceptions: [
      {
        myth: 'PHP purani slow insecure language hai.',
        truth: 'PHP 8.3+ with OPcache, Strict Types, Composer PSR-4, aur PDO Prepared Statements modern Laravel/Symfony/WordPress VIP par billions of fast secure requests daily serve karta hai.',
      },
    ],
  },
};
