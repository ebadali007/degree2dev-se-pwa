export const SKILLS_DEEP_2 = {
  wordpress: {
    whyInvented:
      'Non-technical teams aur store owners har blog post, banner ya product price badalne ke liye developer ko code edit karne nahi bol sakte. WordPress ne extensible Hook Architecture + Template Hierarchy + EAV Meta Storage ke saath duniya ka sabse flexible CMS ecosystem banaya.',
    underTheHood:
      'WordPress boot hote hi core -> mu-plugins -> active plugins -> theme `functions.php` load karke **`WP_Hook`** priority-sorted callback trees populate karta hai (`do_action` / `apply_filters` integer priority `1..999` buckets par iterate karta hai!). Database mein **`wp_posts`** core entities rakhta hai aur **`wp_postmeta`** EAV (`meta_key`, `meta_value` key-value pairs) flex storage deta hai — lekin zyada unindexed `meta_query` filters `wp_postmeta` par heavy SQL joins create karke stores slow karte hain (isi liye WooCommerce ne **HPOS — High-Performance Order Storage** dedicated tables introduce kiye!).',
    stepByStepTrace: `URL /product/kurta -> WP Rewrite Rules -> WP_Query Main SQL
  -> Template Hierarchy checks: single-product.php -> single.php -> index.php
  -> Fires WP_Hook priority buckets (1..10..99) -> Escaped PHP HTML / REST JSON`,
    concepts: [
      {
        name: 'WP_Hook Priority Queue & Why Filters Must Return',
        mentalModel: '`do_action` = Radio broadcast ("Order ban gaya, jisne sunna hai apna kaam karo"). `apply_filters` = Assembly line ("Product price aayi hai, discount laga kar aage PASS karo!").',
        howItWorks:
          'Har `add_filter` callback ko pichle priority callback se output milta hai aur uska return value agle priority ko pass hota hai. Agar tumne `return $value;` miss kiya, toh pipeline mein `null` chala jata hai aur UI content/prices gayab ho jaati hain!',
        exampleTrace: 'Priority 5 changes price -> Priority 10 adds tax -> Priority 20 formats currency symbol!',
      },
      {
        name: 'EAV `wp_postmeta` Bottleneck vs `no_found_rows` & HPOS',
        mentalModel: 'EAV har extra field ko ek alag vertical row mein rakhta hai — 5 fields filter karne par DB ko 5 baar same table self-join karna parta hai!',
        howItWorks:
          'Default `WP_Query` har query par slow `SQL_CALC_FOUND_ROWS` (poori table count for pagination) chalata hai. Widgets/AJAX mein `"no_found_rows" => true` aur `"update_post_term_cache" => false` DB time 5x kam kar dete hain; heavy custom schemas mein dedicated SQL tables ya WooCommerce HPOS lagate hain.',
        exampleTrace: 'Always pass `"no_found_rows" => true` when you do not render Page 1, 2, 3 pagination links!',
      },
    ],
    misconceptions: [
      {
        myth: 'WordPress slow hota hai sirf isliye kyunki woh PHP par chalta hai.',
        truth: 'WordPress slow hota hai 40 bloated page-builder plugins, unindexed `meta_query` loops, missing page/object caching, aur render-blocking JS/images se — clean custom theme + OPcache + caching 100ms mein load hota hai!',
      },
    ],
  },
  'rest-apis': {
    whyInvented:
      'Distributed clients (Browser React, Mobile iOS/Android, Third-Party Webhooks) tightly coupled binary RPCs ya shared DB access par break ho jaate the. Roy Fielding ke REST architectural constraints ne HTTP ki native semantics (Uniform Resource URIs, Statelessness, Caching, Verbs) ko universal integration standard banaya.',
    underTheHood:
      'Stateless REST mein server requests ke beech client memory session RAM mein hold nahi karta — har request khud apna `Authorization` proof aur parameters laati hai (jisse koi bhi load-balanced backend server request handle kar sakta hai!). **Idempotency** HTTP verbs ka critical law hai: `GET`, `PUT`, `DELETE` repeat karne par same resource state rakhte hain; `POST` non-idempotent hai isliye payments/orders par explicit `Idempotency-Key` header zaroori hota hai!',
    stepByStepTrace: `Frontend apiRequest():
  ├─ Sets AbortSignal.timeout(8000) + Content-Type + Bearer/Cookie
  ├─ Checks res.ok (because native fetch() RESOLVES on 404/500!)
  └─ Parses error JSON cleanly -> Triggers UI error state instead of silent crash`,
    concepts: [
      {
        name: 'Offset Pagination (`?page=2`) vs Cursor Pagination (`?after=id_99`)',
        mentalModel: 'Offset = "Line mein 5000 logon ko ginn kar skip karo phir 20 do." Cursor = "Seedha bookmark ID #99 ke aage ke 20 do!"',
        howItWorks:
          'Offset `LIMIT 20 OFFSET 100000` mein DB pehle 100,020 rows scan karke discard karta hai ($O(n)$ slow!) aur beech mein naya item insert ho toh duplicate rows dikhti hain! Cursor pagination indexed `WHERE id < :cursor LIMIT 20` ($O(\log n)$ instant!) chalata hai.',
        exampleTrace: 'Infinite scroll feeds & large order logs -> ALWAYS Cursor Pagination!',
      },
      {
        name: '4xx Client Mistakes vs 5xx Server Failures & Retry Rules',
        mentalModel: 'Agar tum galat password (`401`) ya invalid email (`422`) bhej rahe ho toh 10 baar retry karne se sahi nahi hoga; retry sirf network glitch (`502/503/504/429`) par karo!',
        howItWorks:
          'Proper status codes frontend UI, API gateways aur monitoring alerts ko automate karne dete hain (`429` par `Retry-After` header follow karo; `401` par refresh token ya login prompt).',
        exampleTrace: 'Never return HTTP 200 `{ error: "Failed" }` — always set accurate 4xx/5xx status codes!',
      },
    ],
    misconceptions: [
      {
        myth: '`fetch()` fail hone par hamesha `catch (err)` block mein chala jata hai.',
        truth: 'Browser `fetch()` sirf network down ya `AbortError` par reject karta hai — server `404` ya `500` bheje toh `res.ok === false` ke saath Promise RESOLVE hota hai!',
      },
    ],
  },
  'ai-tools': {
    whyInvented:
      'Software engineering mein boilerplate writing, API exploration aur cross-file refactoring huge developer hours khati thi. LLM coding agents (Claude, Cursor, Antigravity, Kiro, ChatGPT) code generation accelerate karte hain — LEKIN probabilistic text prediction deterministic engineering guarantees nahi deti, isliye structured AI Engineering Workflow zaroori hai.',
    underTheHood:
      'LLMs next-token probability distributions par chalte hain inside a finite **Context Window**! Agar context mein purane irrelevant chat logs bhar jayein (**Context Rot**) ya architectural invariants missing hon, toh model plausible-looking **Hallucinated APIs, Outdated Library Versions, aur Missing Edge Guards** generate karta hai ("AI Slop"). **Spec-Driven Context Engineering** (exact types, constraints, acceptance criteria, `.cursorrules`) search space ko narrow karke deterministic correctness dramatically badhati hai!',
    stepByStepTrace: `[Vague Prompt] -> High Ambiguity -> Hallucinated libs / Missing Auth / "Fix Loop"!
[Spec-Driven]: Exact Files + TS Interfaces + Security Constraints + Verification Command
                  └─> Small Scoped Diff -> Human Diff Review -> Build & Tests Pass!`,
    concepts: [
      {
        name: 'Context Engineering & Breaking "Fix Loops"',
        mentalModel: 'Agar AI 2 baar galat patch laga de, toh aur gusse mein "fix it!" likhne se context window gande patches se aur confuse ho jati hai.',
        howItWorks:
          'Fix loop todne ka rule: (1) Chat reset/rewind karo ya root-cause analysis maango *without editing code first*, (2) Exact runtime error stack trace + minimal reproduction files do, (3) Chote atomic diffs approve karo.',
        exampleTrace: 'Rule: "Explain the root cause in 3 bullets and check file X before modifying any code."',
      },
      {
        name: 'AI Security & Slopsquatting Verification Checklist',
        mentalModel: 'AI tera fastest junior pair-programmer hai — lekin git commit par signature TUMHARA hota hai!',
        howItWorks:
          'Merge se pehle 4 cheezein ALWAYS khud audit karo: (1) Naye packages `package.json` mein sach mein exist aur active hain? (2) AuthN + AuthZ ownership + Prepared Statements mojood hain? (3) Koi secret `.env` hardcoded nahi? (4) `npm run build` + boundary cases pass hue?',
        exampleTrace: 'Never blind-accept `dangerouslySetInnerHTML`, `any`, empty `catch {}`, or unpinned unknown packages!',
      },
    ],
    misconceptions: [
      {
        myth: 'AI tools aane ke baad CS fundamentals (DSA, DB, Networks, Security) seekhne ki zaroorat nahi.',
        truth: 'Bilkul ulta! AI typing sasti kar deta hai, isliye **Architecture, Debugging, Verification aur Domain Modeling** (jo SMIU BS-SE sikhata hai!) ab engineer ki sabse mehngi value hai.',
      },
    ],
  },
  'toolchain-agile': {
    whyInvented:
      'Copy-pasted `final_v2_REAL_final.zip` folders aur FTP direct edits team projects ko corrupt kar dete the. Git Content-Addressable DAG, automated CI/CD deploys (Vercel/GitHub Pages), aur async Sprint/Loom workflows zero-fear collaboration ke liye invent hue.',
    underTheHood:
      'Git file diffs nahi, poora **Snapshot Content-Addressable Filesystem** hai! Har file byte-stream ko **SHA-1 Hash** milta hai (**Blob**); har folder filename->blob hashes list karta hai (**Tree**); aur har **Commit** root tree hash + parent commit hash point karta hai (**Immutable DAG**)! Branches bas 41-byte text pointer files (`.git/refs/heads/main`) hain! Isliye `git checkout -b` instantaneous hai aur shared branch par `git revert` naya inverse commit add karke history safe rakhta hai (jabke `push --force` shared pointers rewrite karke teammates ka kaam tod deta hai!).',
    stepByStepTrace: `[Commit A (parent: null)] ◀── [Commit B (parent: A)] ◀── main (41-byte ref file!)
                                       ▲
                                       └── [Commit C (feat/cart)] ◀── feat/cart`,
    concepts: [
      {
        name: 'Git Internals (Blob -> Tree -> Commit) & Why Secrets Leak Forever',
        mentalModel: 'Git mein koi bhi committed file purane snapshot ID ke andar lock rehti hai — agle commit mein delete karne se purana commit nahi mit-ta!',
        howItWorks:
          'Agar `.env` file commit 1 mein chali gayi aur commit 2 mein tumne delete kar di, toh bhi commit 1 ka Blob hash poori git history aur GitHub public scrape streams mein zinda rehta hai! Isliye `.gitignore` commit #0 se active hona chahiye aur leaked keys HAMESHA immediately revoke/rotate hoti hain.',
        exampleTrace: 'Always run `git status` and `git diff --staged` BEFORE `git commit`!',
      },
      {
        name: '`git merge` vs `git rebase` vs `git revert`',
        mentalModel: '`revert` = bank correction entry (safe, transparent); `reset --hard` = page phaad dena (sirf apne local unpushed rough work par!).',
        howItWorks:
          '`merge` dono branches ki history preserve karte hue merge commit banata hai. `rebase` tumhare local feature commits ko latest `main` ke top par cleanly replay karta hai (linear history!) — GOLDEN RULE: kabhi pushed shared `main` branch par rebase/force-push mat karo!',
        exampleTrace: 'Feature branch local cleanup = `rebase`; Undo live broken PR on `main` = `git revert <sha>`.',
      },
    ],
    misconceptions: [
      {
        myth: 'GitHub aur Git ek hi cheez hain.',
        truth: 'Git tumhare laptop par chalne wala local distributed version-control engine hai; GitHub/GitLab remote hosting + Pull Requests + CI/Actions collaboration platform hai.',
      },
    ],
  },
  python: {
    whyInvented:
      'C/C++ likhna slow aur memory-bug-prone tha aur shell scripts bade logic par mess ban jaate the. Guido van Rossum ne C ke power extensions aur readable clean syntax ko blend karke Python banaya taake developer productivity aur scientific/AI computing 10x fast ho.',
    underTheHood:
      'CPython mein har single value (even integer `5`!) Heap par ek **`PyObject`** C struct hai (`ob_refcnt` + `ob_type` pointer). Memory management **Immediate Deterministic Reference Counting** se hoti hai (`ob_refcnt == 0` -> instant `free`!) + **Generational Cyclic GC** jo circular islands (`A <-> B`) sweep karta hai! **GIL (Global Interpreter Lock)** ek C mutex hai jo `ob_refcnt` corruption rokne ke liye ek waqt mein ek thread ko Python bytecode chalane deta hai — isliye NumPy/I/O C-extensions `Py_BEGIN_ALLOW_THREADS` se GIL release karke true parallel C speed dete hain, aur CPU-heavy pure Python `multiprocessing` se alag OS processes chalata hai!',
    stepByStepTrace: `a = [1, 2]  -> Heap PyObject(refcnt=1)
b = a       -> Same PyObject(refcnt=2)
del a       -> refcnt=1 (Alive!)
del b       -> refcnt=0 -> Immediately Freed! (Unless cyclic A<->B, handled by Cyclic GC!)`,
    concepts: [
      {
        name: 'Reference Counting + Cyclic GC + Why GIL Exists',
        mentalModel: 'Kamre mein jitne log light dekh rahe hain unka count (`refcnt`) likhna — 0 hote hi turant switch off! GIL = Ek hi notebook par 2 log ek saath count update na kar sakein isliye pen lock rakhna.',
        howItWorks:
          'Agar 2 threads bina GIL ke `ob_refcnt++` aur `ob_refcnt--` ek saath karein toh race condition se memory crash ya leak ho jayega (har single object par atomic lock lagana single-thread code slow kar deta!). Isliye I/O bound apps `asyncio` (1 thread waits on epoll), aur CPU bound apps `ProcessPoolExecutor` ya C-extensions use karti hain.',
        exampleTrace: 'FastAPI `async def` handles thousands of concurrent API/DB calls cleanly despite GIL!',
      },
      {
        name: 'Mutable Default Argument Trap & Late-Binding Closures',
        mentalModel: 'Python function default value ko ghar ke gate par 1 baar paint karta hai — har mehmaan usay modify karega toh agle mehmaan ko wahi gandi deewar milegi!',
        howItWorks:
          '`def f(x, cache=[])` mein `[]` module load par **def execute hote waqt** ek baar banta hai, har function call par nahi! Hamesha `cache: list | None = None` lo aur function body ke andar `if cache is None: cache = []` initialize karo.',
        exampleTrace: 'Same trap in loops: `[lambda: i for i in range(3)]` all return `2` unless `lambda i=i: i` binds early!',
      },
    ],
    misconceptions: [
      {
        myth: 'Python `async/await` code automatically multiple CPU cores use karta hai.',
        truth: '`asyncio` single-threaded cooperative multitasking hai (I/O concurrency ke liye awesome, CPU-bound math ke liye `multiprocessing` chahiye).',
      },
    ],
  },
  java: {
    whyInvented:
      '1990s mein C++ software har CPU/OS (Windows/Solaris/Mac) par alag recompile hota tha aur manual `malloc/free` pointer crashes systems gira dete the. Sun Microsystems ne **JVM Write-Once-Run-Anywhere Bytecode + Automatic Tracing GC** banaya enterprise reliability ke liye.',
    underTheHood:
      'Java source -> `javac` -> Platform-independent `.class` Bytecode -> **HotSpot JVM**: pehle bytecode **Interpreter** par chalta hai + profiling counters track hote hain -> warm methods **C1 Client JIT** (fast compile) par jaate hain -> hot loops **C2 Server JIT** (aggressive inlining, loop unrolling, Escape Analysis!) se native CPU machine code ban jaate hain (aksar C++ jitni fast steady-state!). Memory mein **Generational Tracing GC (G1GC / ZGC)** young Eden objects aur long-lived Old Gen track karta hai — aur **Escape Analysis** jo object method ke bahar escape nahi karta usay Heap ke bajaye directly Stack/Registers par allocate kar deta hai!',
    stepByStepTrace: `Order.java ─(javac)─▶ Order.class (Bytecode) ─▶ HotSpot JVM:
  ├─ Cold startup: Interpreter + Profiling
  ├─ Warm code: C1 JIT Compiler
  └─ Hot loop (>10,000 calls): C2 Aggressive JIT -> Native Machine Code + G1GC Heap!`,
    concepts: [
      {
        name: 'HotSpot JIT (C1 -> C2) & Escape Analysis',
        mentalModel: 'Pehle note padh kar gaana gao (Interpreter); jo gaana roz gaate ho usay zubaani rat kar fast perform karo (C2 Native Code)!',
        howItWorks:
          'Isi warmup ki wajah se Java servers short CLI scripts mein slow lagte hain (JVM boot + warmup ~1s), lekin 24/7 banking/API servers par C2 JIT runtime profiling ke mutabiq actual live paths optimize karke massive throughput deta hai.',
        exampleTrace: 'Benchmarks in Java MUST use warmup iterations (JMH) so you measure C2 JIT, not cold startup!',
      },
      {
        name: 'String Pool, `==` vs `.equals()`, and `hashCode()` Contract',
        mentalModel: '`equals()` = Do log dikhne mein same hain kya? `hashCode()` = Dono ek hi shelf bucket mein baithenge kya?',
        howItWorks:
          'Java String literals (`"ADMIN"`) JVM **String Intern Pool** share karte hain, lekin `new String(...)` ya JSON parsed strings naye Heap objects hote hain — isliye `==` fail hota hai! Aur agar class mein `equals()` override karo toh `hashCode()` override karna MANDATORY hai warna `HashMap`/`HashSet` equal objects ko dhoondh nahi payega!',
        exampleTrace: 'Java 16+ `record OrderDto(Long id, int total)` auto-generates correct `equals`, `hashCode`, & `toString`!',
      },
    ],
    misconceptions: [
      {
        myth: 'Java slow aur interpreted language hai isliye C++ se bohot peeche hai.',
        truth: 'JVM **HotSpot C2 JIT** hot paths ko runtime par speculative native machine code mein compile karta hai — enterprise server workloads mein Java ultra-fast hai.',
      },
    ],
  },
  nodejs: {
    whyInvented:
      'Apache/PHP ke purane thread-per-connection servers 10,000 idle Keep-Alive / WebSocket connections par gigabytes RAM aur OS context switches mein mar jaate the (C10K Problem). Ryan Dahl ne Chrome **V8** + **libuv** async OS kernel (`epoll`/`kqueue`) mila kar non-blocking server JS runtime banaya.',
    underTheHood:
      'Node.js architecture 2 engines par khadi hai: **V8** (JS Heap + Hidden Classes + Call Stack) aur **libuv** (C library jo OS network sockets non-blocking `epoll`/`kqueue` se monitor karti hai + 4-thread **Thread Pool** file I/O, DNS lookup aur `crypto`/`zlib` ke liye). Event Loop har tick mein **6 Phases** ghoomta hai: `Timers (setTimeout)` -> `Pending Callbacks` -> `Idle/Prepare` -> `Poll (Incoming HTTP/IO!)` -> `Check (setImmediate)` -> `Close Callbacks` — aur HAR callback ke beech `process.nextTick()` + **Promise Microtasks** drain hote hain!',
    stepByStepTrace: `┌─▶ [1. Timers: setTimeout/Interval]
│      └─(drain nextTick & Promises)─▶ [2. Pending] ─▶ [4. Poll: HTTP & I/O!]
│                                                          │
└──── [6. Close] ◀── [5. Check: setImmediate] ◀────────────┘`,
    concepts: [
      {
        name: 'libuv 6 Phases + `libuv` Thread Pool (`UV_THREADPOOL_SIZE`)',
        mentalModel: 'Network sockets OS kernel khud alert karta hai (0 thread wait); lekin File read, `bcrypt`, `zlib`, `dns.lookup` 4-worker helper team (`libuv` pool) mein chalte hain.',
        howItWorks:
          'Agar API par sab users ek saath `bcrypt.hash` ya heavy file reads chalayein, toh default 4 `libuv` threads saturate ho kar file I/O slow kar sakte hain (`UV_THREADPOOL_SIZE` tune hoti hai). Aur kabhi bhi synchronous `*Sync()` ya unyielding `while` loop request route mein mat rakho warna Poll phase ruk kar **saare users hang** ho jayenge!',
        exampleTrace: 'HTTP Sockets -> OS epoll (unlimited scale) | `fs.promises`/`crypto` -> libuv 4-thread pool!',
      },
      {
        name: 'Backpressure in Node.js Streams (`pipeline` vs `.pipe()`)',
        mentalModel: 'Agar 1Gbps fast disk read pipe 10Mbps slow mobile user ko data bhej raha hai bina break lagaye, toh server RAM mein 1GB data jam kar crash ho jayega!',
        howItWorks:
          'Node Streams `highWaterMark` (default 16KB/64KB buffer) par read pause kar dete hain jab tak slow client network buffer drain na kare (**Backpressure**)! Always `stream/promises` `pipeline()` use karo kyunki purana `.pipe()` error hone par streams close nahi karta aur memory leak kar deta hai.',
        exampleTrace: 'await pipeline(fs.createReadStream("big.csv"), gzip, res); // Auto-backpressure & auto-cleanup!',
      },
    ],
    misconceptions: [
      {
        myth: 'Node.js poori tarah single-threaded hai — andar koi threads nahi hote.',
        truth: 'Tumhara JS code aur Event Loop 1 main thread par chalta hai, lekin `libuv` C++ worker thread pool (default 4 threads) aur Worker Threads (`node:worker_threads`) background parallel kaam karte hain.',
      },
    ],
  },
};
