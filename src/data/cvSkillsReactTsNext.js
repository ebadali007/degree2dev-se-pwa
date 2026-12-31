export const CV_SKILLS_REACT_TS_NEXT = [
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Programming Language',
    badge: 'Type-Safe Engineering',
    tagline: 'JavaScript ke upar Static Type System — production bugs ko code run karne se PEHLE editor mein pakarna.',
    smiuBridge: 'CSC104 (OOP Interfaces), MAT104 (Set Unions), Formal Methods / Verification',
    aboutSkill:
      'TypeScript Microsoft ka banaya hua JavaScript ka **strictly-typed superset** hai jo compile hokar pure JS banta hai. Production projects mein jahan 10+ files aur REST APIs hon, wahan plain JS mein typo (`user.emial`), `undefined` property access, ya galat prop type runtime par user ka screen todte hain. TypeScript IDE mein hi turant autocomplete aur compile error de kar 80% silly bugs paida hone se pehle khatam kar deta hai!',
    whenWhyProjects: {
      kabUseHotaHai: 'Har React/Next.js SaaS, Analytics Dashboard, API contract layer aur multi-developer codebase mein.',
      konSeProjectsMe: [
        'Web Application & Analytics Dashboard (Typed API payloads, chart props & KPI calculators)',
        'Next.js Full-Stack Apps (End-to-end shared types between API Routes & React UI)',
        'Reusable Component Libraries (Strict prop contracts & autocomplete)',
      ],
      kyunUseHotaHai:
        'Jab `Product` object mein `price` ko `pricePkr` rename karte ho, toh TypeScript 0.5 second mein poore project ki har affected line highlight kar deta hai (Refactoring Confidence!). Aur AI coding tools (Cursor/Claude) ko typed interfaces do toh accuracy 3x badh jati hai.',
      kabUseNaKarein:
        'Chote 30-line throwaway automation script ya quick 1-file prototype mein setup overhead skip ho sakta hai — aur kabhi bhi `any` type use karke TypeScript ko disable mat karo (`unknown` + narrowing use karo)!',
    },
    codeStructure: {
      folderTree: `src/
├── types/
│   ├── api.ts          # API response shapes & error envelopes
│   └── domain.ts       # Core Product, Order, User interfaces & unions
├── components/
│   └── MetricCard.tsx  # Typed props: interface MetricCardProps { ... }
└── tsconfig.json       # Compiler rules ("strict": true, path aliases)`,
      anatomyExplanation:
        'TypeScript 2 phases mein chalta hai: **Build/IDE Check Time** (saari `interface`, `type`, `<T>` generics check hoti hain — yahan errors pakre jaate hain) aur **Runtime** (saare types strip ho kar pure JavaScript bachti hai!). Isliye external API JSON validate karne ke liye TypeScript type guards / Zod runtime check bhi zaroori hota hai.',
      codingElements: [
        {
          element: '`interface` vs `type`',
          syntax: 'interface User { id: number; name: string; }\ntype Role = "admin" | "editor" | "viewer";',
          whatItDoes: 'Object shapes aur string literal unions define karta hai (`type` unions/intersections ke liye best, `interface` object contracts ke liye).',
          whenToUse: 'Har component prop, API DTO aur state object par.',
          example: 'interface ButtonProps { label: string; variant?: "primary" | "ghost"; }',
        },
        {
          element: 'Discriminated Unions (`status: "loading" | "success" | "error"`)',
          syntax: 'type AsyncState<T> =\n  | { status: "loading" }\n  | { status: "error"; message: string }\n  | { status: "success"; data: T };',
          whatItDoes: 'Impossible states ko type level par impossible banata hai — `status === "success"` check karte hi TS ko pata chal jata hai `data` guaranteed mojood hai!',
          whenToUse: 'API fetching state, Payment steps, Form modals.',
          example: 'if (state.status === "success") return <Chart data={state.data} />;',
        },
        {
          element: 'Generics (`<T>`)',
          syntax: 'interface ApiResponse<T> { ok: boolean; data: T; }',
          whatItDoes: 'Reusable type blueprint jo alag-alag data types (`ApiResponse<User>`, `ApiResponse<Order[]>`) ke saath type safety preserve karta hai.',
          whenToUse: 'Reusable fetch wrappers, Table/List components, React Hooks.',
          example: 'function firstOrNull<T>(items: T[]): T | null { return items[0] ?? null; }',
        },
        {
          element: 'Type Narrowing & `unknown` vs `any`',
          syntax: 'function formatErr(err: unknown) {\n  if (err instanceof Error) return err.message;\n  return "Unknown error";\n}',
          whatItDoes: '`any` type checker band kar deta hai (dangerous!). `unknown` force karta hai ke pehle runtime check (`typeof`, `in`, `instanceof`) karo.',
          whenToUse: 'Har `catch (err)` block aur third-party/API JSON parsing mein.',
          example: 'if (typeof val === "string") val.toUpperCase();',
        },
        {
          element: 'Utility Types (`Partial<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`)',
          syntax: 'type UpdateUserDto = Partial<Pick<User, "name" | "email">>;',
          whatItDoes: 'Existing types se naye types derive karta hai bina duplicate fields likhe (DRY principle!).',
          whenToUse: 'PATCH update forms, dictionary maps (`Record<string, number>`), public DTOs (`Omit<User, "passwordHash">`).',
          example: 'type PublicUser = Omit<User, "passwordHash">;',
        },
      ],
    },
    story: {
      title: 'Kahani: `any` Type Lagane Ki Jaldi — Jisne Analytics Dashboard Production Par White-Screen Kar Diya!',
      narrative:
        'Analytics Dashboard banate waqt deadline tight thi toh ek dev ne API response par `const data: any = await res.json()` likh diya aur `data.revenue.monthly.map(...)` chalaya. Backend team ne `monthly` ka naam `byMonth` badal diya — TypeScript ne ZERO error diya kyunki `any` tha! Live user par screen crash! Jab Ebad ne proper `interface DashboardMetrics` + Discriminated Union state lagaya, toh backend response contract badalte hi compiler ne 3 files mein exact errors pakar liye!',
    },
    situations: [
      {
        situation: 'Data table component banana hai jo kabhi Users dikhaye, kabhi Orders — har baar `any[]` use karna par raha hai.',
        whyItHappens: 'Generic typing use nahi ki.',
        howToHandle: 'Generic component `<DataTable<T>>` likho — row click callback automatic exact `User` ya `Order` type dega!',
        snippet: `interface DataTableProps<T> {\n  rows: T[];\n  onSelect: (row: T) => void;\n}`,
      },
      {
        situation: 'Form create ke liye `Product` ke saare fields required hain lekin edit/patch ke liye sab optional chahiye.',
        whyItHappens: 'Do duplicate interfaces banane se ek update hota hai aur doosra out-of-sync rehta hai.',
        howToHandle: '`Partial<Omit<Product, "id">>` utility type use karo — single source of truth!',
        snippet: `type ProductDraft = Partial<Omit<Product, "id">>;`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Production Typed Fetch Wrapper + Discriminated Union State',
        language: 'typescript',
        explanation: 'Analytics Dashboard aur SaaS projects mein har API call is clean typed pattern se hoti hai:',
        code: `export type LoadState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

export async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
  return (await res.json()) as T;
}`,
      },
    ],
    quiz: [
      {
        q: '`catch (err)` ya unknown JSON data par `any` ke bajaye `unknown` use karna kyun safe hai?',
        options: [
          '`unknown` code ko 2x fast run karta hai',
          '`unknown` force karta hai ke property access karne se pehle `typeof`/`instanceof` narrowing check likho',
          '`any` deprecated hai',
          '`unknown` CSS fix karta hai',
        ],
        answerIndex: 1,
        explanation: '`any` type safety disable karta hai, jabke `unknown` safe type narrowing enforce karta hai.',
      },
      {
        q: 'Existing `User` interface se `passwordHash` field hata kar naya `PublicUser` type banane ke liye kaunsa utility type use hoga?',
        options: ['`Partial<User>`', '`Omit<User, "passwordHash">`', '`Required<User>`', '`Readonly<User>`'],
        answerIndex: 1,
        explanation: '`Omit<Type, Keys>` specified keys ko remove karke clean subset type banata hai.',
      },
    ],
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend Framework',
    badge: 'UI & State Engine',
    tagline: 'Declarative Component Architecture: JSX, Props, State, Hooks, Reconciliation & Custom Hooks.',
    smiuBridge: 'CSC104 (Composition), CSC102 (Tree Reconciliation), CSC206 (Component Architecture), SEN203 (HCI)',
    aboutSkill:
      'React UI ko **Component Tree** aur **State ke Function (`UI = f(state)`)** ke taur par dekhta hai. Purane jQuery/Vanilla JS mein tumhe khud DOM dhoondh kar manually text/class update karni parti thi (jisse sync bugs aate the!). React mein tum bas state update karte ho (`setCart(...)`), aur React Virtual DOM Reconciliation ke zariye sirf badla hua minimal real DOM update karta hai!',
    whenWhyProjects: {
      kabUseHotaHai: 'Jab UI interactive, stateful aur component-reusable ho (Dashboards, PWAs, SaaS, Headless E-commerce frontends).',
      konSeProjectsMe: [
        'BolEnglish & Degree2Dev PWAs (Multi-module offline interactive learning apps)',
        'Analytics Dashboards (Filterable charts, tables, real-time KPI states)',
        'Headless WooCommerce Storefronts (Instant cart drawers, variant selectors, live filters)',
      ],
      kyunUseHotaHai:
        'Unidirectional data flow (Parent -> Child via props) bugs trace karna easy banata hai; Custom Hooks logic reuse karte hain bina UI se chipkaye; ecosystem (Next.js, Tailwind, Vite) unmatched hai.',
      kabUseNaKarein:
        'Simple static 3-page brochure site jisme zero interactivity ho (HTML/CSS ya lightweight SSG fast aur simple hai), ya server-rendered simple WordPress blog jahan PHP theme kaafi hai.',
    },
    codeStructure: {
      folderTree: `src/
├── components/
│   ├── ui/               # Pure reusable atoms (Button, Modal, CodeBlock)
│   ├── layout/           # AppShell, Navbar, ErrorBoundary
│   └── features/         # Domain modules (AnalyticsChart, CartDrawer)
├── hooks/                # Custom Hooks (useDebounce, useOfflinePwa, useFetch)
├── context/              # Shared global state (Theme, Auth, ProgressContext)
├── utils/                # Pure JS helpers (no React dependency!)
└── App.jsx               # Top-level composition & routing`,
      anatomyExplanation:
        'Har React component ek JS function hai jo JSX return karta hai. Render cycle 3 steps mein chalta hai: **Trigger** (initial mount ya `setState`) -> **Render** (React component function call karke naya Virtual Tree banata hai — yahan side effects mat karo!) -> **Commit** (sirf changed DOM nodes update + `useEffect` run after paint!).',
      codingElements: [
        {
          element: 'JSX & Keys (`key={item.id}`, NEVER array index for dynamic lists!)',
          syntax: '{items.map((item) => <Row key={item.id} item={item} />)}',
          whatItDoes: 'Unique `key` React ko batati hai list reorder/delete par kaunsa DOM node reuse karna hai — index key input state corrupt karti hai!',
          whenToUse: 'Har `.map()` list rendering mein.',
          example: '<option key={c.code} value={c.code}>{c.title}</option>',
        },
        {
          element: 'Props vs State (Derived State Rule!)',
          syntax: 'const [items, setItems] = useState([]);\nconst total = items.reduce((s, i) => s + i.price, 0); // NOT useState!',
          whatItDoes: 'Props parent se read-only aate hain; State component ki memory hai. **Rule:** Jo value existing state/props se compute ho sake uske liye kabhi extra `useState` + `useEffect` mat banao!',
          whenToUse: 'Filtered lists, totals, counts, validation errors — hamesha render ke dauran calculate karo.',
          example: 'const filtered = useMemo(() => items.filter(...), [items, query]);',
        },
        {
          element: '`useState` Functional Updater (`setCount(c => c + 1)`)',
          syntax: 'setItems((prev) => [...prev, newItem]);',
          whatItDoes: 'Stale closure bug rokta hai jab multiple updates batch hon ya async callback ke andar update ho.',
          whenToUse: 'Jab naya state purane state par depend karta ho.',
          example: 'setOpen((prev) => !prev);',
        },
        {
          element: '`useEffect` + Cleanup (External Sync ONLY)',
          syntax: 'useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);',
          whatItDoes: 'React ko external world (API fetch, subscriptions, timers, `window` events) se sync karta hai aur unmount par cleanup karta hai.',
          whenToUse: 'Fetching, event listeners, localStorage sync — NEVER for simple data formatting!',
          example: 'return () => controller.abort();',
        },
        {
          element: '`useRef` (Mutable Box Without Re-Render + DOM Access)',
          syntax: 'const inputRef = useRef(null);\ninputRef.current?.focus();',
          whatItDoes: 'DOM focus/scroll ya mutable timer IDs store karna bina extra render trigger kiye.',
          whenToUse: 'Input focus, scroll-to-top, storing previous value or interval ID.',
          example: 'const timerRef = useRef(null);',
        },
        {
          element: 'Custom Hooks (`useDebounce`, `useLocalStorage`)',
          syntax: 'function useDebounce(value, ms = 300) { ... return debounced; }',
          whatItDoes: 'Stateful logic ko multiple components ke beech cleanly reuse karta hai.',
          whenToUse: 'Jab 2+ components ek hi stateful pattern (fetching, PWA status, debouncing) share karein.',
          example: 'const { isOnline, offlineReady } = useOfflinePwa();',
        },
      ],
    },
    story: {
      title: 'Kahani: `useEffect` Infinite Loop Aur `index` Key Ne Shopping Cart Galat Product Delete Kar Diya!',
      narrative:
        'Do real React disasters jo Ebad ki tarah har dev ko ek baar zaroor takrate hain:\n1) Dev ne `useEffect(() => { setFiltered(items.filter(...)); }, [items, filtered])` likha! `filtered` dependency mein hone se har render par `setFiltered` chalta, naya array reference banta, aur phir `useEffect` trigger — browser 100% CPU par hang! Fix: `filtered` ko state mein rakho hi mat — direct `const filtered = items.filter(...)` compute karo!\n2) Cart list mein `key={index}` lagaya aur 1st item delete kiya. Item #2 ka quantity input item #1 ki purani value dikha raha tha! `key={item.id}` lagate hi bug gayab!',
    },
    situations: [
      {
        situation: 'Search input par user type karta hai lekin filter hone wala array 5,000 items ka hai aur typing laggy ho rahi hai.',
        whyItHappens: 'Har keystroke par 5,000 items sort/filter ho rahe hain ya unrelated parent re-render heavy child chala raha hai.',
        howToHandle: 'Debounced search (`useDebounce`) + `useMemo` for heavy filter/sort + pagination/windowing!',
        snippet: `const visible = useMemo(() => {\n  return items.filter((i) => i.title.toLowerCase().includes(debouncedQ));\n}, [items, debouncedQ]);`,
      },
      {
        situation: 'Prop drilling: `App -> Layout -> Sidebar -> Header -> UserBadge` mein 5 levels neeche `user` pass karna par raha hai.',
        whyItHappens: 'Har intermediate component ko unused props pass karne par rahe hain.',
        howToHandle: 'Pehle **Component Composition** (`children`) dekho; agar auth/theme/progress global ho toh **React Context** (`ProgressContext`) ya lightweight store use karo!',
        snippet: `const { theme, toggleTheme } = useProgress();`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Custom `useDebounce` Hook + Safe Search Component',
        language: 'jsx',
        explanation: 'Clean React hook pattern — zero derived-state `useEffect` anti-pattern:',
        code: `function useDebounce(value, delayMs = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id); // Cleanup har keystroke par!
  }, [value, delayMs]);
  return debounced;
}

export function ProductSearch({ products }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 250);

  // Derived directly during render — no extra state needed!
  const matches = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return q ? products.filter((p) => p.name.toLowerCase().includes(q)) : products;
  }, [products, debouncedQuery]);

  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}`,
      },
    ],
    quiz: [
      {
        q: 'React list mein `key={index}` use karna kab serious bug create karta hai?',
        options: [
          'Jab list mein 5 items hon',
          'Jab items add, delete, ya reorder hote hon aur rows ke andar local state/inputs hon',
          'Jab Tailwind classes use hon',
          'Kabhi nahi',
        ],
        answerIndex: 1,
        explanation: 'Index shift hone par React purani DOM/component state galat item ke saath attach kar deta hai; unique stable `item.id` use karein.',
      },
      {
        q: 'Agar `firstName` aur `lastName` state hain, toh `fullName` ko kis tareeqe se banana best React practice hai?',
        options: [
          'Ek naya `useState` aur `useEffect` bana kar update karein',
          'Render ke dauran directly derive karein: `const fullName = `${firstName} ${lastName}``',
          'localStorage mein save karein',
          'Global window variable lagayein',
        ],
        answerIndex: 1,
        explanation: 'Derived values ko render time par compute karne se double renders aur out-of-sync bugs khatam hote hain.',
      },
    ],
  },
  {
    id: 'nextjs',
    name: 'Next.js (App Router & Full-Stack)',
    category: 'Full-Stack Framework',
    badge: 'Production React Stack',
    tagline: 'React ko full-stack production engine banana: Server vs Client Components, SSR/ISR, SEO, API Routes & Edge.',
    smiuBridge: 'SEN304 (Web Eng SSR/SEO), CSC206 (Client-Server Separation), CEN303 (HTTP/Caching)',
    aboutSkill:
      'Plain React (Vite) ek **Client-Side SPA** deta hai — fast interactivity lekin poor SEO aur initial blank HTML while JS loads. **Next.js** React ke upar File-System Routing, Server Components (zero client JS!), SSR/SSG/ISR caching, Image/Font optimization, aur API Route Handlers / Server Actions laata hai taake tum ek hi repo mein blazing-fast SEO + Full-Stack apps ship kar sako!',
    whenWhyProjects: {
      kabUseHotaHai: 'Jab SEO, fast initial load (LCP), dynamic OpenGraph social previews, ya secure server-side API/DB calls React ke saath chahiye hon.',
      konSeProjectsMe: [
        'Headless WordPress / WooCommerce Frontends (SEO product pages via ISR + fast React cart)',
        'SaaS Marketing + Web App Platforms (Landing pages SSG + App dashboard SSR)',
        'AI Full-Stack Apps (Server Actions calling Claude/OpenAI securely without leaking keys!)',
      ],
      kyunUseHotaHai:
        'React Server Components (RSC) heavy markdown/DB libraries server par hi run karke browser ko 0KB JS bhejte hain; built-in `next/image` WebP optimization aur Vercel zero-config deployment production quality guarantees dete hain.',
      kabUseNaKarein:
        'Pure offline-first static PWA (jaise BolEnglish ya Degree2Dev) jahan zero Node server chahiye aur static GitHub Pages/Surge/SW precache ideal hai — wahan React + Vite zyada simple, light aur 100% offline-friendly hai!',
    },
    codeStructure: {
      folderTree: `app/
├── layout.tsx          # Root HTML/Font shell (Server Component)
├── page.tsx            # "/" route (Server Component by default!)
├── loading.tsx         # Automatic React Suspense skeleton UI
├── error.tsx           # Route-level Error Boundary ("use client")
├── products/
│   └── [slug]/
│       └── page.tsx    # Dynamic route + generateMetadata() SEO!
├── api/
│   └── orders/
│       └── route.ts    # Backend HTTP GET/POST Route Handler (Server-only!)
└── components/
    └── CartDrawer.tsx  # "use client" ONLY on interactive leaves!`,
      anatomyExplanation:
        'App Router mein har folder ek URL segment hai aur har `page.tsx` default **Server Component** hai (direct DB/env secrets access kar sakta hai, `useState` nahi!). Jab `onClick`, `useState` ya `window` chahiye ho, tab sirf us chote interactive leaf component ke top par `"use client"` lagate hain.',
      codingElements: [
        {
          element: 'Server Component (Default) vs `"use client"` Boundary',
          syntax: '"use client";\nimport { useState } from "react";',
          whatItDoes: 'Server components database/API fetch karte hain bina client JS bheje; Client components browser interactivity chalate hain.',
          whenToUse: 'Data fetching aur SEO layout = Server; Buttons, Modals, Inputs = `"use client"` leaf!',
          example: '// Server page passes initial data prop -> <InteractiveChart data={data} />',
        },
        {
          element: 'Dynamic Routes (`[slug]`) & `generateMetadata()`',
          syntax: 'export async function generateMetadata({ params }) { ... }',
          whatItDoes: 'Har WordPress/Product URL ke liye server par fresh SEO `<title>` aur OpenGraph image tags generate karta hai.',
          whenToUse: 'Product pages, blog posts, user profiles.',
          example: 'export default async function ProductPage({ params }: { params: Promise<{ slug: string }> })',
        },
        {
          element: 'SSR (`no-store`) vs SSG (`force-cache`) vs ISR (`revalidate`)',
          syntax: 'await fetch(url, { next: { revalidate: 60 } }); // ISR every 60s!',
          whatItDoes: 'Control karta hai page build par cache ho, har 60 seconds baad refresh ho, ya har request par fresh bane.',
          whenToUse: 'Catalogs = ISR (60s); User Cart/Dashboard = `no-store`; About page = Static.',
          example: 'export const revalidate = 60;',
        },
        {
          element: 'Route Handlers (`app/api/.../route.ts`) & Server Actions (`"use server"`)',
          syntax: 'export async function POST(req: Request) { const body = await req.json(); return Response.json({ ok: true }); }',
          whatItDoes: 'Secure backend endpoints jahan API keys, DB writes aur webhook verification chalti hai.',
          whenToUse: 'Form mutations, payment webhooks, third-party API proxy.',
          example: 'const key = process.env.STRIPE_SECRET_KEY; // Safe on server!',
        },
        {
          element: '`next/image` & `next/link`',
          syntax: '<Image src={img} width={600} height={400} alt="..." />',
          whatItDoes: 'Automatic WebP/AVIF resizing, lazy loading (no CLS!) aur client-side prefetch navigation.',
          whenToUse: 'Har internal link aur image par instead of raw `<a>` / `<img>`.',
          example: '<Link href="/courses" prefetch={true}>Courses</Link>',
        },
      ],
    },
    story: {
      title: 'Kahani: Root `layout.tsx` Par `"use client"` Laga Diya — Aur Next.js Ke Saare Speed/SEO Faide Khatam Ho Gaye!',
      narrative:
        'Ek developer ko `ThemeContext` lagana tha toh usne root `app/layout.tsx` par `"use client"` likh diya! Result: neeche ke saare 30 pages client bundle mein aa gaye, server secrets access band ho gaya aur Lighthouse score gir gaya! Senior solution? Root `layout.tsx` ko Server Component hi rakho, aur sirf ek chota `<ThemeProvider>` client wrapper bana kar `{children}` uske andar pass karo! Server children phir bhi 100% server par hi render hote hain!',
    },
    situations: [
      {
        situation: 'Error aaya: `Hydration failed because initial UI does not match what was rendered on the server`.',
        whyItHappens: 'Server par `new Date().toLocaleTimeString()` ya `window.innerWidth` alag tha aur client par alag render hua!',
        howToHandle: 'Browser-only values (`localStorage`, live client clock, `window`) ko `useEffect` ke andar read karo jab component mount ho jaye!',
        snippet: `const [mounted, setMounted] = useState(false);\nuseEffect(() => setMounted(true), []);\nif (!mounted) return null;`,
      },
      {
        situation: 'Headless WordPress par client ne product price update ki, lekin Next.js ISR page 10 minute tak purani price dikha raha hai.',
        whyItHappens: 'Time-based `revalidate: 600` 10 minutes cache hold kar raha hai.',
        howToHandle: 'WordPress save hook se Next.js `/api/revalidate?secret=...` hit karwao aur `revalidatePath("/products/" + slug)` chalao — instant live update!',
        snippet: `import { revalidatePath } from "next/cache";\nrevalidatePath(\`/products/\${slug}\`);`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Next.js App Router Page Fetching Headless WordPress with ISR',
        language: 'tsx',
        explanation: 'Server Component SEO metadata + 60-second ISR caching + Client leaf separation:',
        code: `// app/products/[slug]/page.tsx (Server Component — 0KB JS sent for fetch!)
import { AddToCartButton } from "@/components/AddToCartButton";

export const revalidate = 60; // ISR: fast CDN + refreshes every 60s

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await fetch(\`https://cms.example.com/wp-json/wp/v2/product?slug=\${slug}\`);
  const [product] = await res.json();

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold">{product.title.rendered}</h1>
      {/* Only interactive button uses "use client" */}
      <AddToCartButton productId={product.id} />
    </main>
  );
}`,
      },
    ],
    quiz: [
      {
        q: 'Next.js App Router mein `"use client"` kahan lagana best practice hai?',
        options: [
          'Hamesha root `app/layout.tsx` par',
          'Sirf un chote interactive leaf components par jahan hooks (`useState`, `onClick`) ya browser APIs chahiye hon',
          'Har API route file par',
          'Sirf CSS files par',
        ],
        answerIndex: 1,
        explanation: 'Server-first default aur small `"use client"` leaves JS bundle chota aur SEO/server performance high rakhte hain.',
      },
      {
        q: 'Next.js mein Hydration Mismatch error aane ki sabse common wajah kya hoti hai?',
        options: [
          'Tailwind CSS use karna',
          'Server render aur Client first render ka output match na hona (e.g., `Date.now()` ya `window`/`localStorage` direct render mein)',
          'TypeScript interfaces',
          'Static images',
        ],
        answerIndex: 1,
        explanation: 'Browser-only ya non-deterministic values render ke dauran direct read karne se server HTML aur client DOM mismatch kar jaate hain.',
      },
    ],
  },
];
