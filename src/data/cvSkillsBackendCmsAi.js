export const CV_SKILLS_BACKEND_CMS_AI = [
  {
    id: 'php',
    name: 'PHP (Modern PHP 8+ & Backend Logic)',
    category: 'Backend & CMS Language',
    badge: 'Server-Side Core',
    tagline: 'Web ki most widely deployed server language: Request/Response lifecycle, Associative Arrays, OOP, PDO SQL & WordPress engine.',
    smiuBridge: 'CSC104 (OOP), CSC201 (Database PDO), CSC302 (SQLi/XSS Security), SEN304 (SSR)',
    aboutSkill:
      'PHP server par chalta hai (shared-nothing architecture: har HTTP request par fresh execution -> HTML/JSON output -> clean memory cleanup!). WordPress, WooCommerce, Laravel aur ~75%+ web CMS backend PHP par chalte hain. Modern PHP 8+ mein strict type declarations (`string`, `int`, `?array`), `match`, `PDO` prepared statements aur Composer OOP autoloading Java/C#/TypeScript jitni hi clean hoti hai!',
    whenWhyProjects: {
      kabUseHotaHai: 'WordPress/WooCommerce custom themes, plugins, REST endpoints, webhooks, aur Laravel/custom server APIs mein.',
      konSeProjectsMe: [
        'Custom WordPress & WooCommerce Stores (Payment callbacks, AJAX handlers, custom checkout fields)',
        'Server-Side Form & Email Processors / Custom Admin Portals',
        'Headless CMS Backend APIs (Custom WP REST endpoints feeding React/Next.js)',
      ],
      kyunUseHotaHai:
        'Har hosting par chal jata hai (cheap cPanel se cloud PHP-FPM tak), zero complex Node memory leak issues (har request clean khatam hoti hai!), aur WordPress/WooCommerce ka 100% core PHP mein hai.',
      kabUseNaKarein:
        'Real-time long-lived WebSocket servers ya heavy persistent in-memory streaming (Node.js/Go better), ya agar poori app pure React/TypeScript monorepo mein rakhni ho (Next.js Route Handlers better).',
    },
    codeStructure: {
      folderTree: `php-app/
├── public/
│   └── index.php       # Front Controller (single entry point)
├── src/
│   ├── Database.php    # PDO connection singleton/factory
│   ├── OrderService.php# Business rules + Transactions
│   └── Helpers.php     # Sanitization & JSON response helpers
├── templates/
│   └── invoice.php     # Escaped HTML template (htmlspecialchars!)
├── .env                # DB_HOST, DB_PASS (NEVER committed to Git!)
└── composer.json       # PSR-4 OOP autoloading & packages`,
      anatomyExplanation:
        'PHP code `<?php ... ?>` tags ke andar server par execute hota hai; browser ko kabhi PHP source code nahi dikhta — sirf output (HTML ya JSON) jata hai! Modern PHP request lifecycle: `Web Server (Nginx/Apache) -> PHP-FPM -> Front Controller -> Input Validation -> PDO Query -> Escaped HTML or json_encode() -> Response`.',
      codingElements: [
        {
          element: 'Superglobals (`$_GET`, `$_POST`, `$_SERVER`, `php://input`)',
          syntax: '$body = json_decode(file_get_contents("php://input"), true) ?? [];',
          whatItDoes: 'Incoming URL params, form data, HTTP headers aur raw JSON body read karta hai.',
          whenToUse: 'Form submissions aur REST API endpoints mein (hamesha sanitize/validate karo!).',
          example: '$page = max(1, (int)($_GET["page"] ?? 1));',
        },
        {
          element: 'Associative Arrays (`["key" => "value"]`)',
          syntax: '$order = ["id" => 101, "status" => "paid", "total" => 2500];',
          whatItDoes: 'PHP ka Swiss-army knife: ordered hash maps jo turant `json_encode($order)` se JSON ban jaate hain.',
          whenToUse: 'Har data structure, API response aur WP query arguments (`$args = [...]`) mein.',
          example: 'echo json_encode(["ok" => true, "data" => $order]);',
        },
        {
          element: 'PDO Prepared Statements (`$pdo->prepare` + `execute`)',
          syntax: '$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");\n$stmt->execute([$email]);',
          whatItDoes: 'SQL structure aur user data ko alag bhejta hai — **100% SQL Injection proof**.',
          whenToUse: 'HAR database query mein jahan koi variable ya user input involve ho.',
          example: '$user = $stmt->fetch(PDO::FETCH_ASSOC);',
        },
        {
          element: 'Output Escaping (`htmlspecialchars`, `esc_html`, `esc_attr`)',
          syntax: 'echo htmlspecialchars($name, ENT_QUOTES, "UTF-8");',
          whatItDoes: '`<script>` characters ko safe HTML entities mein badal kar **XSS attacks** rokta hai.',
          whenToUse: 'Jab bhi PHP variable HTML template mein print ho.',
          example: '<h1><?= esc_html($productTitle) ?></h1>',
        },
        {
          element: 'Modern PHP 8+ Type Hints & `declare(strict_types=1)`',
          syntax: 'function calcTotal(int $price, int $qty): int { return $price * $qty; }',
          whatItDoes: 'Function arguments aur return types enforce karta hai taake silent string/int bugs na hon.',
          whenToUse: 'Custom PHP classes, WordPress plugin classes aur API services mein.',
          example: 'public function findOrder(int $id): ?array { ... }',
        },
      ],
    },
    story: {
      title: 'Kahani: `<?php echo $_GET["search"]; ?>` — Ek Line Ki XSS Aur White-Screen-of-Death!',
      narrative:
        'Ek developer ne custom search page par likha: `<h3>Results for: <?php echo $_GET["s"]; ?></h3>`. Security test mein kisi ne URL mein `?s=<script>alert(document.cookie)</script>` daala aur alert pop ho gaya! Doosra issue: usne string `echo` HTML se PEHLE `header("Location: ...")` call kar diya toh `Cannot modify header information - headers already sent` crash aaya! Lesson: (1) Output hamesha `htmlspecialchars` / `esc_html` se escape karo, (2) Redirect/JSON headers hamesha kisi bhi output se PEHLE bhejo!',
    },
    situations: [
      {
        situation: 'Error aaya: `Warning: Cannot modify header information - headers already sent`!',
        whyItHappens: '`header(...)` ya `setcookie(...)` call karne se pehle koi whitespace, `echo`, ya PHP warning print ho chuki hai.',
        howToHandle: 'Saare logic, headers, aur redirects top par execute karo HTML render shuru karne se pehle (aur pure PHP files ke end par `?>` closing tag mat lagao taake trailing space na leak ho!).',
        snippet: `<?php\nheader("Content-Type: application/json");\necho json_encode(["ok" => true]);\n// Notice: NO closing ?> at end of pure PHP files!`,
      },
      {
        situation: 'WordPress/PHP form submit par attacker SQL string daalne ki koshish kar raha hai.',
        whyItHappens: 'Raw string concatenation inside SQL.',
        howToHandle: 'Strict Prepared Statements (`$pdo->prepare` or `$wpdb->prepare`) + type casting `(int)`!',
        snippet: `$stmt = $pdo->prepare("SELECT id FROM orders WHERE id = ? AND user_id = ?");\n$stmt->execute([(int)$id, (int)$currentUserId]);`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Clean Secure PHP JSON API Endpoint (Prepared Statement + Status Code)',
        language: 'php',
        explanation: 'Modern defensive PHP endpoint jo React/Next.js frontend se safely baat karta hai:',
        code: `<?php
declare(strict_types=1);
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method Not Allowed"]);
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);
$email = filter_var($input["email"] ?? "", FILTER_VALIDATE_EMAIL);

if (!$email) {
    http_response_code(422);
    echo json_encode(["error" => "Valid email is required"]);
    exit;
}

http_response_code(200);
echo json_encode(["ok" => true, "subscribed" => $email]);`,
      },
    ],
    quiz: [
      {
        q: 'Pure PHP class/library files ke bilkul aakhir mein closing `?>` tag omit karne ki best practice kyun hai?',
        options: [
          'PHP 8 mein `?>` invalid hai',
          'Accidental trailing spaces/newlines `headers already sent` error paida kar sakte hain',
          'Code 10x tez chalta hai',
          'WordPress crash hota hai',
        ],
        answerIndex: 1,
        explanation: '`?>` ke baad koi bhi hidden space/newline output buffer shuru kar deta hai jo JSON headers aur redirects tod deta hai.',
      },
      {
        q: 'PHP mein database queries ko SQL Injection se bachane ka sabse reliable tareeqa kya hai?',
        options: [
          '`addslashes()` lagana',
          'PDO / `$wpdb` Parameterized Prepared Statements use karna',
          '`str_replace("SELECT", "")`',
          'Base64 encode karna',
        ],
        answerIndex: 1,
        explanation: 'Prepared statements SQL syntax aur parameter values ko driver level par separate rakhte hain.',
      },
    ],
  },
  {
    id: 'wordpress',
    name: 'WordPress & WooCommerce CMS Engineering',
    category: 'CMS & E-Commerce',
    badge: '4+ Yrs CV Specialty',
    tagline: 'Page-builder clicker nahi — Real CMS Engineering: Template Hierarchy, Hooks, CPT, WP_Query, Headless REST & Speed.',
    smiuBridge: 'CSC201 (MySQL Schema), CSC206 (Observer Hooks), CSC302 (Nonces/Escaping), SEN304 (SEO/CWV)',
    aboutSkill:
      'Duniya mein do tarah ke WordPress devs hote hain: (1) Jo heavy Elementor + 35 random plugins install karke 8-second slow site banate hain, aur (2) **WordPress / CMS Engineers** (jaise Ebad Ali!) jo custom PHP templates, `add_action`/`add_filter` Hooks, Custom Post Types, clean `WP_Query`, WooCommerce payment/AJAX hooks, Technical SEO aur Headless REST architectures likhte hain!',
    whenWhyProjects: {
      kabUseHotaHai: 'Content-heavy sites, Blogs, Corporate websites, aur E-Commerce stores jahan client ko non-technical Admin Dashboard chahiye.',
      konSeProjectsMe: [
        'Custom WooCommerce Stores (Tailored product pages, AJAX live search, custom shipping/payment gateways)',
        'Headless WordPress + Next.js Apps (Admin team WP use kare, users super-fast Next.js dekhein!)',
        'Custom Agency Themes & Plugins (Zero bloat, 95+ Lighthouse performance)',
      ],
      kyunUseHotaHai:
        'Built-in battle-tested Admin UI, Auth, Media Library, Roles, SEO ecosystem aur WooCommerce checkout — clients ko day 1 se content manage karne ki azadi milti hai half budget mein.',
      kabUseNaKarein:
        'Real-time collaborative SaaS (Figma/Analytics Dashboard with complex relational permissions) — wahan WordPress ka `wp_postmeta` EAV table slow aur awkward ho jata hai; custom Next.js/SQL backend best hai.',
    },
    codeStructure: {
      folderTree: `wp-content/themes/custom-brand-theme/
├── style.css              # Theme header metadata (Required by WP!)
├── functions.php          # Enqueue scripts/styles, CPTs, Hooks & AJAX registration
├── header.php             # <head> + wp_head() hook + semantic <header>
├── footer.php             # <footer> + wp_footer() hook
├── front-page.php         # Homepage template
├── single-product.php     # Single custom/WooCommerce template override
├── archive.php            # Category/Listing template
├── template-parts/        # Reusable partials (card-product.php, hero.php)
└── inc/
    ├── ajax-search.php    # Nonce-verified wp_ajax handlers
    └── rest-endpoints.php # Custom register_rest_route() for Headless React`,
      anatomyExplanation:
        'WordPress **Template Hierarchy** ke hisaab se decide karta hai URL par kaunsi PHP file chale (`single-{post_type}.php -> single.php -> singular.php -> index.php`). **Never edit Core or Parent Theme files directly** — hamesha Custom Theme ya Child Theme + `functions.php` Hooks (`add_action` = do something, `add_filter` = modify & return data) use karo!',
      codingElements: [
        {
          element: 'Actions vs Filters (`add_action` & `add_filter`)',
          syntax: 'add_action("wp_enqueue_scripts", "theme_assets");\nadd_filter("excerpt_length", fn() => 24);',
          whatItDoes: 'Action kisi event par extra code chalata hai; Filter incoming value modify karke `return` karta hai (Filter mein `return` bhool gaye toh content gayab!).',
          whenToUse: 'Assets load karne, WooCommerce checkout fields/totals modify karne, custom hooks par.',
          example: 'add_action("woocommerce_thankyou", "send_order_to_crm");',
        },
        {
          element: 'Custom `WP_Query` + `wp_reset_postdata()`',
          syntax: '$q = new WP_Query(["post_type" => "product", "posts_per_page" => 8, "no_found_rows" => true]);',
          whatItDoes: 'Clean paginated DB queries chalata hai. **`wp_reset_postdata()`** mandatory hai warna main page ka `$post` corrupt ho jata hai!',
          whenToUse: 'Featured products, custom sections, related posts (kabhi `query_posts()` use mat karo!).',
          example: 'if ($q->have_posts()) { while ($q->have_posts()) { $q->the_post(); ... } wp_reset_postdata(); }',
        },
        {
          element: 'WordPress Security Triad (`wp_verify_nonce`, `current_user_can`, `esc_*`)',
          syntax: 'check_ajax_referer("search_nonce", "nonce");\necho esc_html(get_the_title());',
          whatItDoes: 'Nonce CSRF attacks rokta hai, `current_user_can` AuthZ check karta hai, aur `esc_html`/`esc_attr`/`esc_url` XSS rokta hai.',
          whenToUse: 'Har AJAX endpoint, admin form aur template echo par.',
          example: '$wpdb->prepare("SELECT * FROM {$wpdb->posts} WHERE ID = %d", $id);',
        },
        {
          element: 'Custom REST API (`register_rest_route`) for Headless React/Next.js',
          syntax: 'register_rest_route("store/v1", "/summary", ["methods" => "GET", "callback" => ...]);',
          whatItDoes: 'Clean lightweight JSON endpoint banata hai without heavy default WP bloat.',
          whenToUse: 'Jab React/Next.js frontend WordPress se super-fast JSON le raha ho.',
          example: 'permission_callback => "__return_true" (public read only!)',
        },
        {
          element: 'Speed & Technical SEO (`no_found_rows`, `defer`, WebP, Schema)',
          syntax: 'wp_enqueue_script("app", $url, [], "1.0", ["strategy" => "defer", "in_footer" => true]);',
          whatItDoes: 'Render-blocking JS khatam karta hai aur `no_found_rows => true` unnecessary SQL `COUNT(*)` rokta hai.',
          whenToUse: 'Har WooCommerce/WP optimization project mein.',
          example: 'wp_dequeue_style("unused-plugin-css");',
        },
      ],
    },
    story: {
      title: 'Kahani: `add_filter` Mein `return` Bhoola Aur Poori WooCommerce Site White Ho Gayi + 42 Plugins Se 1.2s Speed!',
      narrative:
        'Do classic WordPress battles:\n1) Ek developer ne WooCommerce currency symbol filter lagaya aur `return $currency;` likhna bhool gaya — pooray store ki saari prices blank ho gayin! Filter HAMESHA modified value return karta hai.\n2) Client ki WooCommerce site 7.8 seconds mein khul rahi thi aur GTmetrix grade F tha. Ebad ne dekha 42 bloated plugins + har page par Elementor/Slider JS + unindexed `meta_query` chal rahe the! 14 useless plugins hata kar custom lightweight PHP template parts, deferred JS, WebP images aur `no_found_rows => true` lagaya — load time **1.1 seconds** par gir gaya aur conversions 35% badh gayin!',
    },
    situations: [
      {
        situation: 'Custom `WP_Query` loop ke baad neeche wale page ka title ya comments galat product ka dikha raha hai!',
        whyItHappens: '`$q->the_post()` global `$post` object overwrite kar deta hai aur reset nahi kiya gaya.',
        howToHandle: 'Custom loop ke foran baad `wp_reset_postdata();` call karo!',
        snippet: `while ($query->have_posts()) : $query->the_post();\n  // render card\nendwhile;\nwp_reset_postdata(); // Global $post restored!`,
      },
      {
        situation: 'WordPress AJAX endpoint par bina login wale ya fake CSRF requests aa rahe hain.',
        whyItHappens: 'Nonce verification missing hai ya `wp_ajax_nopriv_` bina check ke state mutate kar raha hai.',
        howToHandle: 'JS ko `wp_localize_script` se nonce do aur PHP handler mein `check_ajax_referer()` + `sanitize_text_field()` lagao!',
        snippet: `check_ajax_referer("store_ajax_nonce", "security");\n$term = sanitize_text_field(wp_unslash($_POST["q"] ?? ""));`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Clean Custom WooCommerce AJAX Search Handler (`functions.php`)',
        language: 'php',
        explanation: 'Secure, fast, zero-bloat WooCommerce search endpoint (Nonce + Escaped JSON + `no_found_rows`):',
        code: `<?php
add_action("wp_ajax_store_live_search", "handle_store_live_search");
add_action("wp_ajax_nopriv_store_live_search", "handle_store_live_search");

function handle_store_live_search(): void {
    check_ajax_referer("store_search_nonce", "nonce");
    $term = sanitize_text_field(wp_unslash($_GET["q"] ?? ""));
    if (strlen($term) < 2) {
        wp_send_json_success([]);
    }

    $query = new WP_Query([
        "post_type"      => "product",
        "post_status"    => "publish",
        "s"              => $term,
        "posts_per_page" => 6,
        "no_found_rows"  => true, // Skips slow SQL_CALC_FOUND_ROWS!
    ]);

    $items = [];
    while ($query->have_posts()) {
        $query->the_post();
        $product = wc_get_product(get_the_ID());
        $items[] = [
            "id"    => get_the_ID(),
            "title" => esc_html(get_the_title()),
            "url"   => esc_url(get_permalink()),
            "price" => $product ? wp_strip_all_tags($product->get_price_html()) : "",
        ];
    }
    wp_reset_postdata();
    wp_send_json_success($items);
}`,
      },
    ],
    quiz: [
      {
        q: 'WordPress mein `add_action` aur `add_filter` mein sabse bada code rule difference kya hai?',
        options: [
          'Koi difference nahi',
          '`add_filter` callback ko HAMESHA modified value `return` karni hoti hai; `add_action` sirf code run karta hai',
          '`add_action` sirf CSS ke liye hai',
          '`add_filter` database delete karta hai',
        ],
        answerIndex: 1,
        explanation: 'Filter mein `return` miss hone par WordPress ko `null` milta hai aur titles/prices/content gayab ho sakte hain.',
      },
      {
        q: 'Custom `WP_Query` loop chalane ke baad `wp_reset_postdata()` call karna kyun mandatory hai?',
        options: [
          'Images compress karne ke liye',
          'Global `$post` pointer ko wapas main page query par restore karne ke liye',
          'Cache clear karne ke liye',
          'Admin login ke liye',
        ],
        answerIndex: 1,
        explanation: '`the_post()` global `$post` change karta hai; reset na karne par template ke baqi sections galat post data dikhate hain.',
      },
    ],
  },
  {
    id: 'rest-apis',
    name: 'REST APIs & HTTP Architecture',
    category: 'Integration & Backend',
    badge: 'System Glue',
    tagline: 'Frontend aur Backend ki zuban: Resource URLs, HTTP Methods, Status Codes, Auth, Pagination & Resilience.',
    smiuBridge: 'CEN303 (HTTP/TCP), CSC206 (Client-Server), Elective: SOA, CSC302 (Auth/CORS)',
    aboutSkill:
      'REST (Representational State Transfer) koi library nahi — yeh ek **HTTP Architectural Style** hai jo React/Next.js frontend, Mobile app, WordPress CMS aur Payment Gateways ko aapas mein baat karata hai! Clean REST API mein URLs **Nouns** hote hain (`/api/orders`), HTTP Verbs **Actions** batate hain (`GET/POST/PATCH/DELETE`), aur Status Codes exact result (`200/201/400/401/403/404/422/429/500`).',
    whenWhyProjects: {
      kabUseHotaHai: 'Har multi-tier app mein jahan frontend browser server DB ya third-party services (Stripe, Headless WP, OpenAI, Courier) se data fetch/save kare.',
      konSeProjectsMe: [
        'Web Application & Analytics Dashboard (Fetching paginated metrics, filters, mutations)',
        'Headless CMS Storefront (React/Next.js talking to WordPress/WooCommerce REST API)',
        'Third-Party Integrations (Payment Gateways, WhatsApp API, Weather/Maps/AI APIs)',
      ],
      kyunUseHotaHai:
        'Stateless (har request self-contained), browser/mobile universal (JSON sab samajhte hain), HTTP caching (`ETag`, `Cache-Control`) built-in milti hai, aur Frontend/Backend teams independently deploy kar sakti hain.',
      kabUseNaKarein:
        'High-frequency bidirectional real-time chat/gaming (use **WebSockets**), ya ultra-dense nested graph queries jahan mobile bandwidth par over-fetching issue ho (consider **GraphQL** or custom BFF endpoint).',
    },
    codeStructure: {
      folderTree: `src/services/
├── httpClient.ts       # Base URL, Auth header injection, timeout & error parser
├── ordersApi.ts        # Resource endpoints: listOrders, getOrder, createOrder
└── types.ts            # Request DTOs & PaginatedResponse<T> contracts`,
      anatomyExplanation:
        'Clean API integration kabhi har React component ke andar raw `fetch("https://.../wp-json/...")` scatter nahi karti! Ek centralized `httpClient` layer hoti hai jo Base URL, `Authorization: Bearer` token, `AbortSignal.timeout()`, consistent JSON error parsing (`if (!res.ok)`), aur pagination handle karti hai.',
      codingElements: [
        {
          element: 'HTTP Verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)',
          syntax: 'GET /api/orders?page=2  |  POST /api/orders  |  PATCH /api/orders/42',
          whatItDoes: '`GET` safe/idempotent read; `POST` naya resource create; `PATCH` partial update; `PUT` full replace; `DELETE` remove.',
          whenToUse: 'Kabhi bhi `GET /api/deleteOrder?id=5` mat banao (crawler link prefetch se delete kar dega!) — mutations hamesha POST/PATCH/DELETE!',
          example: 'await fetch("/api/orders/42", { method: "PATCH", body: JSON.stringify({ status: "shipped" }) });',
        },
        {
          element: 'Status Codes (`2xx`, `4xx`, `5xx`)',
          syntax: '200 OK | 201 Created | 400/422 Validation | 401 Login | 403 Forbidden | 404 | 429 Rate Limit | 500/504',
          whatItDoes: 'Frontend ko exact pata chalta hai retry kare, login modal khole, ya field error dikhaye.',
          whenToUse: 'Backend APIs likhte waqt aur Frontend `if (!res.ok)` error handlers mein.',
          example: 'if (res.status === 401) redirectToLogin();',
        },
        {
          element: '`fetch` Gotcha: `res.ok` Check! (`fetch` rejects ONLY on network down, NOT 404/500!)',
          syntax: 'const res = await fetch(url);\nif (!res.ok) throw new Error(`HTTP ${res.status}`);',
          whatItDoes: 'Browser `fetch()` 500 Internal Server Error par bhi Promise resolve karta hai! `if (!res.ok)` check mandatory hai.',
          whenToUse: 'HAR `fetch()` call mein — warna error screen ki jagah empty data crash aayega.',
          example: 'const errBody = await res.json().catch(() => ({}));',
        },
        {
          element: 'Pagination (`?page=1&limit=20` or Cursor `?after=id_99`)',
          syntax: 'GET /api/orders?limit=25&cursor=ord_881',
          whatItDoes: '100,000 rows ek saath bhej kar server aur phone RAM crash hone se bachata hai.',
          whenToUse: 'Har list/table/feed endpoint par day 1 se.',
          example: '{ items: [...], nextCursor: "ord_906", hasMore: true }',
        },
        {
          element: 'Headers (`Content-Type`, `Authorization`, `Idempotency-Key`)',
          syntax: 'headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` }',
          whatItDoes: 'Metadata carrier — server ko batata hai payload JSON hai, kaun call kar raha hai, aur retry safe kaise rahe.',
          whenToUse: 'Protected routes aur POST/PATCH mutations par.',
          example: '"Idempotency-Key": crypto.randomUUID()',
        },
      ],
    },
    story: {
      title: 'Kahani: `fetch()` Par `404` Aaya Lekin `catch(err)` Block Kabhi Chala Hi Nahi!',
      narrative:
        'Junior developer ne likha: `try { const r = await fetch("/api/stats"); const d = await r.json(); setStats(d); } catch { showError(); }`. Jab API ne `500 Server Error` HTML page bheja, `fetch()` ne reject nahi kiya! Woh `r.json()` par toot kar `SyntaxError: Unexpected token <` dikhane laga aur users confuse! Rule: Native `fetch()` sirf Wi-Fi band hone par reject karta hai — `4xx`/`5xx` ke liye HAMESHA `if (!r.ok)` check karke error throw karo!',
    },
    situations: [
      {
        situation: 'User dashboard tab change karta hai lekin slow pichle tab ki API late aa kar naye tab ka chart overwrite kar deti hai.',
        whyItHappens: 'In-flight HTTP request cancel nahi ki gayi.',
        howToHandle: '`AbortController` pass karo aur cleanup mein `controller.abort()` call karo!',
        snippet: `useEffect(() => {\n  const ac = new AbortController();\n  fetch(\`/api/chart?range=\${range}\`, { signal: ac.signal }).then(...);\n  return () => ac.abort();\n}, [range]);`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Production-Grade TypeScript API Client Helper',
        language: 'typescript',
        explanation: 'Timeout + `res.ok` guard + clean error parsing ek reusable function mein:',
        code: `export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(\`/api\${path}\`, {
      ...options,
      signal: options.signal ?? controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || \`Request failed with HTTP \${res.status}\`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeoutId);
  }
}`,
      },
    ],
    quiz: [
      {
        q: 'Native Browser `fetch()` agar server se `500 Internal Server Error` receive kare toh Promise kya karta hai?',
        options: [
          'Automatically reject hota hai aur `catch` mein jata hai',
          'RESOLVE hota hai with `res.ok === false` — isliye `if (!res.ok)` check zaroori hai!',
          'Page reload karta hai',
          '3 baar auto-retry karta hai',
        ],
        answerIndex: 1,
        explanation: '`fetch()` sirf network failure ya aborted request par reject hota hai, HTTP 4xx/5xx par resolve hota hai.',
      },
      {
        q: 'Partial update (jaise sirf user ka `phone` field update karna without sending poora user object) ke liye kaunsa HTTP verb best hai?',
        options: ['GET', 'PATCH', 'HEAD', 'OPTIONS'],
        answerIndex: 1,
        explanation: '`PATCH` partial updates ke liye hota hai, jabke `PUT` full resource replacement ke liye.',
      },
    ],
  },
  {
    id: 'ai-tools',
    name: 'AI-Assisted Engineering (Claude, Cursor, Antigravity, Kiro, ChatGPT)',
    category: 'Modern Engineering Workflow',
    badge: 'Force Multiplier',
    tagline: 'Vibe-coding vs Disciplined AI Engineering: Context Design, Spec-Driven Dev, Verification & Security Hygiene.',
    smiuBridge: 'SEN201 (Requirements Specs), SEN302 (Quality Verification), CSC302 (Security Code Assessment)',
    aboutSkill:
      'Tumhari CV par Claude AI, Antigravity, Cursor, Kiro aur ChatGPT likha hai — yeh aaj ki industry ka sabse bada edge hai, LEKIN interviewers ab ek sharp test lete hain: **"Kya tum sirf blindly copy-paste (Vibe Coder) ho, ya tum AI ke saath Architecture & Verification own karne wale Engineer ho?"** Difference yeh hai: Amateur vague prompt de kar bina parhe commit kar deta hai; Pro Engineer **Context + Constraints + Edge Cases** deta hai, diff line-by-line review karta hai, aur security/tests khud verify karta hai!',
    whenWhyProjects: {
      kabUseHotaHai: 'Prototyping, refactoring legacy PHP/JS, writing unit tests, TypeScript migrations, documentation aur debugging unfamiliar stacks.',
      konSeProjectsMe: [
        'Rapid Feature Delivery (Dashboard charts, CRUD scaffolding, Tailwind UI shells in minutes)',
        'Legacy Code Refactoring (Messy PHP/JS ko modular typed code mein convert karna)',
        'Test Generation & Code Review (Edge cases aur OWASP checks generate karwana)',
      ],
      kyunUseHotaHai:
        'Boilerplate aur exploration speed 3x–5x badhti hai, jisse engineer zyada time architecture, UX aur business correctness par laga sakta hai.',
      kabUseNaKarein:
        'Secrets/`.env`/customer PII public chat mein paste mat karo! Aur bina khud samjhe critical auth, payment math ya SQL migrations blind merge mat karo.',
    },
    codeStructure: {
      folderTree: `project/
├── .cursorrules / AGENTS.md # Project stack, naming & security rules for AI agents!
├── docs/
│   └── SPEC.md              # Kiro-style Requirement -> Design -> Task breakdown
└── src/
    ├── types/               # Strict TS interfaces = AI guardrails!
    └── __tests__/           # Automated verification that AI changes didn't break logic`,
      anatomyExplanation:
        'Disciplined AI workflow 4 stages mein chalta hai: **1. Context & Spec** (Target files, constraints, acceptance criteria — SRE!) -> **2. Scoped Generation** (Chote focused changes ek waqt mein) -> **3. Diff & Security Audit** (Check karo hallucinated packages, N+1 loops, missing auth checks, `any` types!) -> **4. Build & Test Verification** (`npm run build` + tests pass).',
      codingElements: [
        {
          element: 'Context Engineering (`@files`, `.cursorrules`, `SPEC.md`)',
          syntax: 'Role + Exact Files + Constraints + Types + Edge Cases + Verification Command',
          whatItDoes: 'AI hallucination 80% kam kar deta hai kyunki model ko guesswork nahi karna parta.',
          whenToUse: 'Har complex feature ya multi-file refactor start karne se pehle.',
          example: '"Read `src/types/order.ts` and `Cart.tsx`; add coupon validation without mutating state; preserve existing tests."',
        },
        {
          element: 'Spec-Driven Development (Kiro / Antigravity Plan Workflow)',
          syntax: 'Requirements -> Architecture/Data Schema -> Task Checklist -> Implement Step-by-Step',
          whatItDoes: 'AI ko seedha 10 files mess karne se rokta hai — pehle design approve hoti hai.',
          whenToUse: 'Naye modules aur full-stack features build karte waqt.',
          example: 'Review schema & edge cases BEFORE generating 500 lines of UI!',
        },
        {
          element: 'AI Diff & Security Audit (Human-in-the-Loop)',
          syntax: 'Check: Package exists? SQL parameterized? AuthZ present? No secrets? Cleanup in useEffect?',
          whatItDoes: 'AI kabhi nonexistent npm package ("slopsquatting") ya unauthenticated endpoint bana sakta hai — developer usay pakarta hai.',
          whenToUse: 'HAR commit aur PR se pehle mandatory.',
          example: 'Run `npm run build` & inspect `git diff` completely before pushing!',
        },
      ],
    },
    story: {
      title: 'Kahani: AI Ne 30 Seconds Mein Working API Likh Di — Lekin Auth Check Aur `package.json` Check Na Karne Par Do Bugs Ghus Gaye!',
      narrative:
        'Ek dev ne ChatGPT se "Node file download API" maangi aur bina dekhe deploy kar di. Code chal gaya, lekin AI ne path validation nahi lagayi thi (Path Traversal!) aur ek unnecessary library add kar di thi. Ebad ne disciplined workflow lagaya: `.cursorrules` mein strict TypeScript + Prepared Statements + AuthZ mandatory rules likhe, Kiro/Antigravity par pehle Spec design ki, aur har AI edit ke baad khud `git diff` + build + boundary checks verify kiye — result: 4x faster shipping AND zero security surprises!',
    },
    situations: [
      {
        situation: 'AI baar-baar ek hi bug fix karte hue naya code tod raha hai ("fix loop").',
        whyItHappens: 'Context window noisy ho chuki hai ya root cause diagnose kiye bina patch lag rahe hain.',
        howToHandle: 'Naya clean prompt start karo with exact error log + minimal failing code + ask: "First explain the root cause in 3 bullets before editing any code!"',
        snippet: `Prompt: "Do NOT edit yet. Read Network error 422 + OrderForm.tsx and identify the exact schema mismatch."`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Weak Prompt vs Senior Spec-Driven AI Prompt',
        language: 'markdown',
        explanation: 'Dekho kaise SMIU SRE (`SEN201`) tumhe 10x better AI Engineer banata hai:',
        code: `WEAK PROMPT:
"Make a WooCommerce discount function in PHP"

SENIOR SPEC-DRIVEN PROMPT:
"Write a WooCommerce PHP helper in inc/discounts.php using strict types:
- Apply 10% off ONLY when subtotal >= 3000 PKR and user has zero previous orders.
- Guard against negative totals, empty cart, and guest users (return 0).
- Use WC_Cart APIs cleanly without direct SQL queries.
- Include 4 edge-case unit assertions to verify behavior."`,
      },
    ],
    quiz: [
      {
        q: 'AI-generated code ko production repo mein merge karne se pehle sabse critical developer step kaunsa hai?',
        options: [
          'Aankh band karke `git push --force` kar dena',
          '`git diff` review karke types, auth/security checks, hallucinated dependencies aur edge cases verify karna + build/tests chalana',
          'Saare TypeScript types `any` kar dena',
          'Comments delete kar dena',
        ],
        answerIndex: 1,
        explanation: 'AI speed multiplier hai, accountability aur architecture/security ownership hamesha engineer ki hoti hai.',
      },
    ],
  },
  {
    id: 'toolchain-agile',
    name: 'Git / GitHub, Vercel, Jira, Slack, Loom & Agile',
    category: 'DevOps & Collaboration',
    badge: 'Team Delivery Engine',
    tagline: 'Code ko team ke saath safely merge aur production par deploy karne ka toolchain: Git DAG, PRs, CI/CD & Remote Flow.',
    smiuBridge: 'MAT104 (Git DAG), SEN401 (SPM/Agile), ENG102/303 (Slack/Loom/PR Writing)',
    aboutSkill:
      'Solo coding laptop par chalti hai; Professional Software Engineering **Git Branches, Pull Requests, Preview Deploys (Vercel), Jira Sprints aur Async Team Communication (Slack + Loom)** par chalti hai! Jab tum Git ka commit graph (DAG), merge conflict resolution, aur zero-downtime preview deployments samajh lete ho, toh kisi bhi remote team mein Day 1 se seamlessly fit ho jaate ho.',
    whenWhyProjects: {
      kabUseHotaHai: 'Har real software project mein — chahe solo portfolio PWA ho (GitHub + Vercel) ya 10-dev remote company (Jira + Slack + Loom + PRs).',
      konSeProjectsMe: [
        'Every Portfolio & Client Project (Git history + README + Vercel/Netlify/Pages live deploy)',
        'Remote Agency & Product Teams (Feature branches -> Preview URL -> PR Review -> Main auto-deploy)',
      ],
      kyunUseHotaHai:
        'Agar kuch toot jaye toh `git revert` 5 seconds mein site wapas zinda kar deta hai; Vercel har PR ka alag preview URL deta hai taake client live merge se pehle test kar sake!',
      kabUseNaKarein:
        'Kabhi bhi `main` branch par force push (`git push --force` on shared main) mat karo, aur kabhi `.env` secrets ya `node_modules/` Git mein commit mat karo!',
    },
    codeStructure: {
      folderTree: `repo/
├── .gitignore          # node_modules/, dist/, .env, *.log
├── .github/workflows/  # Automated CI lint/build/deploy pipelines
├── README.md           # Setup, architecture, live demo & portfolio guide
└── vercel.json         # Optional SPA rewrites / headers config`,
      anatomyExplanation:
        'Git 3 areas par kaam karta hai: **Working Directory** (edited files) -> `git add` -> **Staging Area** (next snapshot prep) -> `git commit` -> **Local Repository** (immutable DAG node) -> `git push` -> **GitHub Remote**. Vercel GitHub se hook hota hai: har feature branch push par Preview URL aur `main` merge par Production auto-deploy!',
      codingElements: [
        {
          element: 'Branching & Atomic Commits (`feat/`, `fix/`)',
          syntax: 'git switch -c feat/cart-coupon\ngit commit -m "feat: add boundary-safe coupon validation"',
          whatItDoes: 'Har feature ko isolated branch par rakhta hai taake `main` hamesha deployable rahe.',
          whenToUse: 'Har naye feature ya bug fix ke liye instead of `main` par direct messy commits.',
          example: 'git switch -c fix/safari-checkout-double-submit',
        },
        {
          element: 'Safe Undo (`git restore` vs `git revert` vs `git reset`)',
          syntax: 'git revert <bad_commit_hash> // Safe on shared branches!',
          whatItDoes: '`revert` ek naya undo commit banata hai (team history safe!); `reset --hard` sirf unpushed local mistakes ke liye.',
          whenToUse: 'Production merge toot jaye toh `git revert` 10 seconds mein safe rollback karta hai.',
          example: 'git restore src/App.jsx // Discard unstaged mistake',
        },
        {
          element: '`.gitignore` & Environment Variables (Vercel Secrets)',
          syntax: '.env\n.env.local\nnode_modules/\ndist/',
          whatItDoes: 'API keys aur heavy build folders ko Git history mein leak hone se rokta hai.',
          whenToUse: 'Repo initialize karte hi Sabse Pehla commit `.gitignore` hona chahiye!',
          example: 'Vercel Dashboard -> Settings -> Environment Variables (Preview vs Production)',
        },
      ],
    },
    story: {
      title: 'Kahani: `.env` File GitHub Public Repo Par Push Hui — Aur 4 Minutes Mein AWS/OpenAI Key Bot Ne Chura Li!',
      narrative:
        'Ek student ne jaldi mein `git add .` chalaya bina `.gitignore` check kiye — aur uski `.env` API key public GitHub par chali gayi! Hackers ke automated bots 24/7 GitHub public stream scan karte hain — 4 minutes mein uski key se $300 ka usage chal gaya! Lesson: (1) Pehle `.gitignore` banao (`git status` dekho before `git add .`), (2) Agar kabhi secret commit ho jaye toh sirf commit delete mat karo — **KEY TURANT ROTATE/REVOKE KARO!**',
    },
    situations: [
      {
        situation: 'Pull Request mein `Merge Conflict` aa gaya hai — developer dar kar branch delete karne laga hai.',
        whyItHappens: 'Do developers ne same file ki same lines alag branches mein edit kar lin.',
        howToHandle: 'Chill! `git pull origin main` karo, editor mein `<<<<<<< HEAD` vs `>>>>>>> main` markers dekh kar dono valid changes combine karo, `npm run build` test karo, phir commit & push!',
        snippet: `git fetch origin\ngit merge origin/main\n# Resolve markers -> test build -> git add . && git commit`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Clean Daily Feature-Branch Workflow (Git + GitHub + Vercel)',
        language: 'bash',
        explanation: 'Har professional team mein daily yahi 6 commands chalti hain:',
        code: `git checkout main && git pull origin main
git checkout -b feat/analytics-export
# ... code + verify npm run build ...
git status
git add src/components/ExportBtn.jsx
git commit -m "feat: add CSV export with sanitized headers"
git push -u origin feat/analytics-export
# Open PR on GitHub -> Check Vercel Preview URL -> Record 90s Loom -> Merge!`,
      },
    ],
    quiz: [
      {
        q: 'Agar galti se ek API Secret Key public GitHub commit mein push ho jaye toh sabse zaroori pehla step kya hai?',
        options: [
          'Sirf ek naya commit daal kar `.env` delete kar dena (purani history mein key abhi bhi rahegi!)',
          'Us API Key ko provider dashboard se TURANT revoke/rotate karna, phir `.gitignore` fix karna',
          'Computer restart karna',
          'Repo rename karna',
        ],
        answerIndex: 1,
        explanation: 'Git history immutable hoti hai aur bots seconds mein keys scrape kar lete hain — key revoke/rotate karna hi real fix hai.',
      },
    ],
  },
];
