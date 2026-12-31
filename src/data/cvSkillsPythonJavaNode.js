export const CV_SKILLS_PYTHON_JAVA_NODE = [
  {
    id: 'python',
    name: 'Python (FastAPI, Automation, Data & AI)',
    category: 'Programming Language',
    badge: 'AI, Data & Backend Powerhouse',
    tagline: 'Readable syntax, batteries-included ecosystem: Data pipelines, AI/LLM backends, FastAPI/Django & automation scripts.',
    smiuBridge: 'CSC103 (PF), MAT106 (Stats), MAT201 (Linear Algebra), Electives: Data Mining & Warehouse',
    aboutSkill:
      'Python ek high-level, dynamically-typed, interpreted language hai jiska philosophy hai **"Readability counts"**. Web backends (FastAPI, Django), Data Science / Machine Learning (Pandas, NumPy, PyTorch), AI Agents / RAG backends, aur Automation scripts (Excel/PDF/Web scraping/DevOps) mein Python duniya ki #1 language hai. JavaScript browser aur full-stack UI chalati hai; Python data, AI aur fast backend APIs ki king hai!',
    whenWhyProjects: {
      kabUseHotaHai: 'Jab AI/LLM integration (OpenAI, Claude, LangChain, RAG), Data Analytics/ETL, FastAPI microservices, ya repetitive file/OS automation karni ho.',
      konSeProjectsMe: [
        'AI SaaS Backends & RAG Chatbots (FastAPI + Embeddings + Vector Search)',
        'Analytics & ETL Data Pipelines (Cleaning CSV/SQL sales data for dashboards)',
        'Django / FastAPI REST Backends (Admin panels, Auth, Cron workers)',
        'Developer Automation Scripts (Image resizing, bulk icon generation, report PDFs)',
      ],
      kyunUseHotaHai:
        'Kam lines mein clean readable code likha jata hai; C/C++ powered libraries (`NumPy`, `Polars`, `PyTorch`) Python syntax ke peeche blazing-fast speed deti hain; FastAPI automatic Type Hints (`Pydantic`) aur Swagger OpenAPI docs generate karta hai!',
      kabUseNaKarein:
        'Browser frontend UI (Python browser mein natively nahi chalta — React/TS use karo), ya ultra-low-latency CPU-bound game engines / real-time trading servers without C-extensions (C++/Rust/Go better; Python mein GIL CPU threads limit karta hai!).',
    },
    codeStructure: {
      folderTree: `python-fastapi-service/
├── app/
│   ├── main.py            # FastAPI app entry, routers & middleware
│   ├── config.py          # Pydantic Settings (.env typed config!)
│   ├── routers/
│   │   └── orders.py      # HTTP route endpoints (/api/orders)
│   ├── schemas/
│   │   └── order.py       # Pydantic validation models (like TypeScript/Zod!)
│   ├── services/
│   │   └── pricing.py     # Pure business logic (isolated from HTTP/DB)
│   └── db/
│       └── session.py     # SQLAlchemy / async DB connection pool
├── tests/
│   └── test_pricing.py    # pytest unit & endpoint tests
├── .venv/                 # Isolated virtual environment (NEVER commit!)
└── requirements.txt       # Exact pinned dependencies (or pyproject.toml)`,
      anatomyExplanation:
        'Python mein **Indentation (4 spaces)** curly braces `{}` ki jagah blocks define karti hai! Har project ek **Virtual Environment (`.venv`)** mein chalta hai taake ek project ke package versions doosre project ko na todein (`npm node_modules` jaisa concept!). Execution entry file (`main.py`) par `if __name__ == "__main__":` ya ASGI server (`uvicorn app.main:app`) se hoti hai.',
      codingElements: [
        {
          element: 'Indentation Blocks & Type Hints (`def`, `->`, `list[str]`)',
          syntax: 'def calc_tax(amount: int, rate: float = 0.17) -> int:\n    return round(amount * rate)',
          whatItDoes: 'Python 3.10+ type hints IDE autocomplete, static checking (`mypy`) aur FastAPI auto-validation chalate hain.',
          whenToUse: 'Har function signature aur API model mein (especially production apps!).',
          example: 'def get_user(user_id: int) -> dict | None:',
        },
        {
          element: 'List & Dict Comprehensions (`[x for x in items if ...]`)',
          syntax: 'paid_ids = [o["id"] for o in orders if o["paid"]]',
          whatItDoes: 'JS `.filter().map()` ka ultra-clean Pythonic one-liner (C-loop speed ke saath!).',
          whenToUse: 'Data filtering, reshaping API JSON, aur ETL transformations mein.',
          example: 'prices_by_id = {p.id: p.price for p in products}',
        },
        {
          element: 'Dictionaries (`dict`), Sets (`set`) & Tuples (`tuple`)',
          syntax: 'seen_emails: set[str] = {"a@b.com"}\npoint: tuple[int, int] = (10, 20)',
          whatItDoes: '`dict` = O(1) HashMap, `set` = O(1) unique lookup, `tuple` = immutable fixed record (safe dict keys!).',
          whenToUse: 'Deduplication (`set`), fast lookups (`dict`), multiple return values (`tuple`).',
          example: 'user_name = payload.get("name", "Guest") # Safe lookup without KeyError!',
        },
        {
          element: 'Context Managers (`with open(...) as f:`)',
          syntax: 'with open("sales.csv", "r", encoding="utf-8") as f:\n    content = f.read()',
          whatItDoes: 'File ya DB connection ko automatically close karta hai EVEN IF beech mein exception aa jaye — zero resource leak!',
          whenToUse: 'Files, DB sessions, HTTP clients (`async with httpx.AsyncClient()`), locks.',
          example: 'with db_pool.connection() as conn: ...',
        },
        {
          element: 'Decorators (`@app.get`, `@lru_cache`, `@dataclass`)',
          syntax: '@lru_cache(maxsize=128)\ndef heavy_lookup(key: str): ...',
          whatItDoes: 'Function ke behavior ko wrapper se extend karta hai (caching, auth checks, routing) bina original logic mess kiye.',
          whenToUse: 'FastAPI routes, memoization, auth guards, logging timing.',
          example: '@app.post("/orders", status_code=201)',
        },
        {
          element: 'Generators (`yield`) & Virtual Envs (`.venv`)',
          syntax: 'def read_lines(path):\n    with open(path) as f:\n        for line in f:\n            yield line.strip()',
          whatItDoes: '10GB log file ko ek saath RAM mein load karne ke bajaye line-by-line lazy stream karta hai (O(1) RAM!).',
          whenToUse: 'Large CSV/log ETL processing aur streaming AI responses.',
          example: 'total = sum(int(row) for row in stream_rows())',
        },
      ],
    },
    story: {
      title: 'Kahani: `def add_item(item, cart=[]):` Aur 8GB CSV File Jisne Server RAM Crash Kar Di!',
      narrative:
        'Do classic Python pitfalls jo har interview mein pooche jaate hain:\n1) Ek junior ne shopping helper likha: `def add_item(item, cart=[]): cart.append(item); return cart`. Jab User B ne `add_item("Shoes")` call kiya bina `cart` pass kiye, toh uske cart mein User A ki `"Watch"` pehle se mojood thi! Kyun? Python mein default mutable arguments (`[]`, `{}`) function definition par **SIRF EK BAAR** create hote hain! Fix: `cart=None` lo aur andar `if cart is None: cart = []` likho.\n2) Doosre project mein 4GB sales export `f.readlines()` se RAM mein load ki aur server crash! Jab `with open(...)` + Generator (`yield` / line iteration) use kiya, toh server sirf **15MB RAM** mein poori 4GB file process kar gaya!',
    },
    situations: [
      {
        situation: 'FastAPI / AI backend par multiple CPU cores hain lekin multi-threading se calculation tez nahi ho rahi!',
        whyItHappens: 'Python CPython ka **GIL (Global Interpreter Lock)** ek waqt mein ek process ke andar sirf 1 thread ko Python bytecode chalane deta hai.',
        howToHandle: 'I/O tasks (APIs, DB calls) ke liye `async/await` (`asyncio`) use karo; CPU-heavy math/ML ke liye `multiprocessing` ya NumPy/C-extension workers use karo!',
        snippet: `# I/O bound -> asyncio | CPU bound -> ProcessPoolExecutor\nfrom concurrent.futures import ProcessPoolExecutor\nwith ProcessPoolExecutor() as pool:\n    results = list(pool.map(heavy_cpu_fn, chunks))`,
      },
      {
        situation: 'API client ko `dict["email"]` access karne par `KeyError` server 500 crash aa raha hai jab field optional ho.',
        whyItHappens: 'Square bracket lookup missing key par exception throw karta hai.',
        howToHandle: '`.get("email", "default")` ya **Pydantic BaseModel** validation use karo (invalid payload par automatic clean `422` return hota hai!).',
        snippet: `email = payload.get("email", "").strip().lower()`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Production FastAPI Endpoint with Pydantic Validation & Safe Mutable Default',
        language: 'python',
        explanation: 'Dekho FastAPI kaise Type Hints + Pydantic use karke automatic validation + OpenAPI docs deta hai:',
        code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()

class OrderRequest(BaseModel):
    product_id: int = Field(gt=0)
    qty: int = Field(ge=1, le=50)
    tags: list[str] | None = None  # Safe: never mutable default []!

@app.post("/api/orders", status_code=201)
async def create_order(body: OrderRequest):
    tags = body.tags if body.tags is not None else []
    if body.product_id == 999:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"ok": True, "product_id": body.product_id, "qty": body.qty, "tags": tags}`,
      },
      {
        title: 'Example 2: Memory-Safe CSV ETL Pipeline with Generator + Context Manager',
        language: 'python',
        explanation: 'Millions of analytics rows bina RAM full kiye aggregate karna:',
        code: `import csv
from collections import defaultdict

def stream_paid_orders(csv_path: str):
    with open(csv_path, mode="r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            if row.get("status") == "paid":
                yield row["city"], int(row["amount_pkr"])

revenue_by_city = defaultdict(int)
for city, amount in stream_paid_orders("orders.csv"):
    revenue_by_city[city] += amount`,
      },
    ],
    quiz: [
      {
        q: 'Python function `def append_log(msg, items=[]):` likhna kyun dangerous bug hai?',
        options: [
          'Python list support nahi karta',
          'Default mutable list `[]` ek hi baar banti hai aur har call mein pichle callers ke items share karti rehti hai (`items=None` use karein)',
          'Syntax error aata hai',
          'FastAPI crash hota hai',
        ],
        answerIndex: 1,
        explanation: 'Default argument expression function define hote waqt ek baar evaluate hota hai; hamesha `items=None` le kar andar nayi list banayein.',
      },
      {
        q: 'Python mein CPU-bound parallel computation tez karne ke liye simple threads ke bajaye kya use karte hain (GIL ki wajah se)?',
        options: [
          '`multiprocessing` / `ProcessPoolExecutor` ya C-backed NumPy',
          '`global` keyword',
          '`print()` statements',
          '`setTimeout()`',
        ],
        answerIndex: 0,
        explanation: 'CPython GIL ek process mein bytecode execution ko 1 thread par serialize karta hai; alag OS processes true multi-core CPU parallelism dete hain.',
      },
    ],
  },
  {
    id: 'java',
    name: 'Java (OOP, JVM, Collections & Spring Boot)',
    category: 'Enterprise Language',
    badge: 'Enterprise & Banking Backbone',
    tagline: 'Write Once, Run Anywhere (JVM): Strict OOP, Multithreading, Collections Framework, Exceptions & Spring Boot APIs.',
    smiuBridge: 'CSC104 (OOP), CSC102 (DSA Collections), CSC202 (JVM Threads), CSC206 (Design Patterns & Spring DI)',
    aboutSkill:
      'Java ek strongly-typed, compiled-to-bytecode language hai jo **JVM (Java Virtual Machine)** par chalti hai. Duniya ke bade banks, telecoms, enterprise ERPs, Android ecosystems aur high-throughput microservices **Java + Spring Boot** par chalte hain! SMIU ke `CSC104 OOP` aur `CSC102 DSA` concepts Java mein sabse clearly dikhte hain kyunki har class, interface, generic collection (`List`, `Map`, `Set`), aur exception explicit hota hai.',
    whenWhyProjects: {
      kabUseHotaHai: 'Large-scale enterprise systems, banking/fintech ledgers, high-concurrency microservices, aur Android/Kotlin ecosystems mein.',
      konSeProjectsMe: [
        'Fintech / Banking / Payment Switch Backends (Spring Boot + JPA/Hibernate + PostgreSQL)',
        'Enterprise ERP, Inventory & Multi-Team Microservices (Strict contracts, long-term maintainability)',
        'High-Throughput Message Consumers (Kafka workers, multi-threaded schedulers)',
      ],
      kyunUseHotaHai:
        'JVM JIT compiler long-running servers ko native C-like speed par optimize karta hai; true multi-threaded OS parallelism (no GIL!); aur Spring Boot Dependency Injection + Transactions enterprise grade reliability dete hain.',
      kabUseNaKarein:
        'Choti 2-week landing pages, rapid static PWAs, ya ultra-tiny serverless functions jahan JVM cold-start memory (100MB+) overkill ho (wahan Next.js/Node/WordPress bohot fast aur sasta hai!).',
    },
    codeStructure: {
      folderTree: `spring-order-service/
├── pom.xml                           # Maven dependencies & Java version (or build.gradle)
└── src/
    ├── main/
    │   ├── java/com/store/orders/
    │   │   ├── OrdersApplication.java# @SpringBootApplication entry main()
    │   │   ├── controller/           # REST endpoints (@RestController)
    │   │   ├── service/              # Business logic & @Transactional
    │   │   ├── repository/           # DB queries (JpaRepository<Order, Long>)
    │   │   └── model/                # @Entity database classes & DTO records
    │   └── resources/
    │       └── application.yml       # Server port, DB URL, profiles
    └── test/
        └── java/com/store/orders/    # JUnit 5 & Mockito unit/integration tests`,
      anatomyExplanation:
        'Java code `.java` files se compile (`javac`) ho kar `.class` **Bytecode** banta hai, jise har OS par mojood **JVM** execute karta hai (ClassLoader -> Bytecode Verifier -> Interpreter + JIT Compiler + Garbage Collector). Enterprise Spring Boot mein **Layered Architecture** strict hoti hai: `Controller (HTTP) -> Service (Business + ACID) -> Repository (SQL/JPA)`.',
      codingElements: [
        {
          element: '`public class`, `interface`, `record` & Access Modifiers (`private`, `protected`, `public`)',
          syntax: 'public record OrderDto(Long id, int totalPkr) {}\npublic interface PaymentGateway { boolean charge(int amt); }',
          whatItDoes: 'Strict encapsulation aur immutable DTO records bina boilerplate getters/setters ke (Java 16+!).',
          whenToUse: 'Domain classes, service contracts, aur API request/response DTOs.',
          example: 'private final OrderRepository repo; // Constructor Injection!',
        },
        {
          element: 'Collections & Generics (`List<T>`, `Map<K, V>`, `Set<T>`)',
          syntax: 'Map<Long, User> userMap = new HashMap<>();\nList<String> names = users.stream().map(User::name).toList();',
          whatItDoes: 'Type-safe Data Structures (`ArrayList` O(1) index, `HashMap` O(1) lookup, `HashSet` unique) + Java Streams pipeline.',
          whenToUse: 'Har data grouping, lookup optimization aur transformations mein.',
          example: 'Optional<User> user = Optional.ofNullable(userMap.get(id));',
        },
        {
          element: '`equals()` / `hashCode()` Contract & `==` vs `.equals()`',
          syntax: 'if ("paid".equals(order.getStatus())) { ... } // NEVER status == "paid"!',
          whatItDoes: 'Java mein `==` memory address compare karta hai! `.equals()` actual text/value compare karta hai (`"paid".equals(x)` null-safe bhi hai!).',
          whenToUse: 'Strings aur custom Objects compare karte waqt ALWAYS `.equals()`!',
          example: 'Objects.equals(a, b); // 100% NullPointerException safe!',
        },
        {
          element: 'Checked vs Unchecked Exceptions & `try-with-resources`',
          syntax: 'try (var conn = dataSource.getConnection()) { ... }',
          whatItDoes: 'Connections automatically close karta hai (`AutoCloseable`) aur explicit exception hierarchy enforce karta hai.',
          whenToUse: 'DB/File/Network streams aur business rule failures par.',
          example: 'throw new InsufficientStockException("Item out of stock");',
        },
        {
          element: 'Dependency Injection & `@Transactional` (Spring Boot)',
          syntax: '@Service\npublic class CheckoutService { @Transactional public Order place(...) { ... } }',
          whatItDoes: 'Spring khud interfaces ki implementations inject karta hai (Low Coupling!) aur DB transaction auto-commit/rollback manage karta hai.',
          whenToUse: 'Multi-step DB writes (Payment + Stock + Order) mein.',
          example: 'Constructor injection makes unit testing with Mockito effortless!',
        },
      ],
    },
    story: {
      title: 'Kahani: `if (role == "ADMIN")` Likha Aur Saare Admins Lock Out Ho Gaye — Java String Pool Bug!',
      narrative:
        'Ek banking portal mein user ka role JSON API/DB se aaya: `String role = req.getRole();`. Junior dev ne likha `if (role == "ADMIN") allow();`. Local hardcoded test mein chal gaya (String Pool same reference!), lekin production mein DB se aayi nayi `String` object ka memory address alag tha — `role == "ADMIN"` FALSE ho gaya aur saare admins block ho gaye! Java rule #1: `==` references check karta hai, values nahi! `"ADMIN".equals(role)` likhte hi (null-safe bhi!) system turant chal pada!',
    },
    situations: [
      {
        situation: 'API par `user.getProfile().getCity()` call par random `NullPointerException (NPE)` crash aa raha hai.',
        whyItHappens: 'Nested object field `null` ho sakti hai aur directly dereference kar li.',
        howToHandle: '`Optional<T>` chaining (`Optional.ofNullable(user).map(User::getProfile)...`) ya defensive null guards lagao!',
        snippet: `String city = Optional.ofNullable(user)\n  .map(User::getProfile)\n  .map(Profile::getCity)\n  .orElse("Karachi");`,
      },
      {
        situation: 'Multi-threaded order counter par `count++` race condition mein values lose kar raha hai.',
        whyItHappens: 'Normal `int++` atomic nahi hota (Read-Modify-Write 3 steps).',
        howToHandle: '`AtomicInteger` ya `synchronized` / `ReentrantLock` / `ConcurrentHashMap` use karo!',
        snippet: `private final AtomicInteger processed = new AtomicInteger(0);\nprocessed.incrementAndGet(); // Thread-safe lock-free!`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Clean Spring Boot Layered Endpoint (Controller -> Transactional Service)',
        language: 'java',
        explanation: 'Enterprise Java code structure jo har backend Java interview mein golden standard hai:',
        code: `@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) { // Constructor Injection
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderDto> create(@Valid @RequestBody CreateOrderReq req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.placeOrder(req));
    }
}

@Service
public class OrderService {
    @Transactional // Rollbacks automatically if any RuntimeException occurs!
    public OrderDto placeOrder(CreateOrderReq req) {
        // 1. Deduct stock atomically  2. Save order  3. Return clean DTO
        return new OrderDto(101L, req.totalPkr());
    }
}`,
      },
    ],
    quiz: [
      {
        q: 'Java mein do `String` values `a` aur `b` compare karne ka null-safe aur correct tareeqa kaunsa hai?',
        options: ['`a == b`', '`Objects.equals(a, b)` ya `"ADMIN".equals(a)`', '`a = b`', '`a != b`'],
        answerIndex: 1,
        explanation: '`==` object memory references compare karta hai; `Objects.equals(a, b)` content compare karta hai aur `null` par crash nahi hota.',
      },
      {
        q: 'Spring Boot mein `@Transactional` annotation service method par lagane ka main faida kya hai?',
        options: [
          'UI colors dark karta hai',
          'Agar method ke andar koi DB write fail ho jaye toh pichle saare SQL updates automatically Rollback ho jaate hain (ACID Atomicity)',
          'HTML cache karta hai',
          'JVM memory double karta hai',
        ],
        answerIndex: 1,
        explanation: 'ACID transaction boundary ensure karti hai ke partial corrupted database state kabhi commit na ho.',
      },
    ],
  },
  {
    id: 'nodejs',
    name: 'Node.js (Backend JS Runtime, Express & Async I/O)',
    category: 'Backend Runtime',
    badge: 'Full-Stack JS Engine',
    tagline: 'Chrome V8 JavaScript server par: Non-blocking Event Loop, Express/Fastify APIs, Streams, Auth & Build Tooling.',
    smiuBridge: 'CSC202 (OS Event Loop/Threads), CEN303 (HTTP/Sockets), CSC206 (Middleware Architecture), SEN304 (Web Eng)',
    aboutSkill:
      'Node.js koi programming language nahi — yeh ek **JavaScript Runtime Environment** hai jo Chrome ke C++ **V8 Engine** aur **libuv** async I/O library ko browser se bahar server par chalata hai! React/Next.js/Vite build tooling peeche Node.js hi chalta hai, aur backend par Express/Fastify APIs, WebSockets, aur BFF (Backend-For-Frontend) proxies mein ek hi language (TypeScript/JS) frontend aur backend dono chalati hai!',
    whenWhyProjects: {
      kabUseHotaHai: 'Real-time chats/notifications (WebSockets), I/O-heavy REST/GraphQL APIs, Next.js full-stack servers, aur BFF API gateways mein.',
      konSeProjectsMe: [
        'Full-Stack TypeScript SaaS Backends (Express / Fastify + Prisma/Postgres + JWT/Cookies)',
        'Real-Time Dashboards & Collaboration Apps (Socket.io / SSE live updates)',
        'Headless CMS Aggregators & Payment Webhook Servers (Stripe/JazzCash verification + Email queues)',
        'Frontend Build & CLI Tooling (Vite, ESLint, Next.js build scripts)',
      ],
      kyunUseHotaHai:
        'Single-language stack (same TS interfaces frontend & backend share karte hain!); Event-driven non-blocking I/O hazaron concurrent connections low RAM mein handle karta hai; `npm` world’s largest package ecosystem hai.',
      kabUseNaKarein:
        'Heavy synchronous CPU calculations (video encoding, ML model inference, huge crypto hashing in main loop) — kyunki Node ka main Event Loop single-threaded hai, CPU loop baqi saare users ko block kar dega (wahan Worker Threads ya Python/Go microservice use karo!).',
    },
    codeStructure: {
      folderTree: `node-api-server/
├── src/
│   ├── server.ts            # Starts HTTP listener & graceful shutdown (SIGTERM)
│   ├── app.ts               # Express/Fastify app, CORS, helmet, rate-limit, routes
│   ├── routes/              # Endpoint definitions -> middleware -> controllers
│   ├── middleware/          # Auth JWT check, Zod request validator, Error handler
│   ├── controllers/         # Extract req params, call service, send res.status().json()
│   ├── services/            # Pure business logic & DB calls
│   └── utils/               # Logger, asyncErrorWrapper, env validator
├── package.json             # Scripts, dependencies, "type": "module"
└── .env                     # PORT, DATABASE_URL, JWT_SECRET (never in Git!)`,
      anatomyExplanation:
        'Node.js ek **Single-Threaded Event Loop** par chalta hai + **libuv Thread Pool** background file/crypto I/O sambhalta hai. Express/Fastify mein har HTTP request ek **Middleware Pipeline** (`req -> cors -> rateLimit -> authGuard -> controller -> globalErrorHandler -> res`) se guzarti hai. Production mein **Graceful Shutdown** (`SIGTERM`) ensure karta hai ke deploy restart par in-flight orders aadhe na kat jayein!',
      codingElements: [
        {
          element: 'Middleware Chain (`(req, res, next) => ...`) & Global Error Middleware',
          syntax: 'app.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));',
          whatItDoes: 'Har request par reusable auth, logging, CORS aur validation lagata hai; 4-argument middleware saare errors centrally catch karta hai.',
          whenToUse: 'Har Express/Node backend API mein DRY error & auth handling ke liye.',
          example: 'router.post("/orders", requireAuth, validateBody(OrderSchema), createOrder);',
        },
        {
          element: 'Non-Blocking Async vs Sync Danger (`fs.promises` vs `fs.readFileSync`)',
          syntax: 'const data = await fs.promises.readFile("config.json", "utf8"); // Good!',
          whatItDoes: '`*Sync()` methods server startup par theek hain, lekin request handler mein chalane par poora server freeze kar dete hain!',
          whenToUse: 'Request handlers mein ALWAYS async `await` / streams use karo.',
          example: 'const hash = await bcrypt.hash(password, 12); // Offloads CPU!',
        },
        {
          element: 'Streams & Pipes (`fs.createReadStream().pipe(res)`)',
          syntax: 'fs.createReadStream("invoice.pdf").pipe(res);',
          whatItDoes: '500MB file ko buffer mein load kiye bina chote chunks mein directly client ko stream karta hai.',
          whenToUse: 'File downloads, CSV exports, video/audio streaming.',
          example: 'pipeline(readStream, gzipTransform, writeStream);',
        },
        {
          element: 'Environment Secrets & Startup Validation (`process.env`)',
          syntax: 'if (!process.env.JWT_SECRET) { console.error("Missing JWT_SECRET"); process.exit(1); }',
          whatItDoes: 'Fail-fast: agar staging/production par secret env missing ho toh app broken chalne ke bajaye startup par hi alert de.',
          whenToUse: 'Server boot entry file (`server.ts`) mein.',
          example: 'const port = Number(process.env.PORT ?? 4000);',
        },
        {
          element: 'Security Middleware (`helmet`, `cors`, Rate Limiting) & Graceful Shutdown',
          syntax: 'process.on("SIGTERM", () => server.close(() => db.end()));',
          whatItDoes: 'Security headers set karta hai, brute-force rokta hai, aur deploy restart par active requests safely finish hone deta hai.',
          whenToUse: 'Every production Node API deployed on Render/Railway/VPS/Docker.',
          example: 'app.use(express.json({ limit: "1mb" })); // Prevent huge payload DoS!',
        },
      ],
    },
    story: {
      title: 'Kahani: `JSON.parse()` Aur `fs.readFileSync` Ne 2,000 Concurrent Users Ki Node.js API Ko Freeze Kar Diya!',
      narrative:
        'Ek Node.js backend normally 3,000 req/sec handle kar raha tha. Phir ek naye `/export` endpoint mein dev ne likha `const raw = fs.readFileSync("50mb.json");` + `bcrypt.hashSync(pw, 14)`! Jaise hi 10 users ne ek saath `/export` hit kiya, Node ka SINGLE Event Loop main thread block ho gaya — aur login, checkout, health-check SAB hang ho kar 504 timeout dene lage! Jab dev ne async `createReadStream().pipe(res)` aur async `bcrypt.hash()` lagaya, toh CPU/I/O thread pool par shift hua aur API wapas 30ms par aa gayi!',
    },
    situations: [
      {
        situation: 'Express route ke andar async `await db.query()` fail hua aur server crash ho gaya ("UnhandledPromiseRejection")!',
        whyItHappens: 'Express v4 automatically async promise rejections ko error middleware mein catch nahi karta (Express v5 karta hai!).',
        howToHandle: 'Har async controller par `try { ... } catch (err) { next(err); }` ya `asyncHandler` wrapper lagao taake Global Error Middleware response de!',
        snippet: `const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);`,
      },
      {
        situation: 'Node server par heavy image resize ya PDF generation chalani hai bina baqi API users ko slow kiye.',
        whyItHappens: 'Heavy CPU task event loop block karta hai.',
        howToHandle: '**Worker Threads** (`worker_threads`) ya background Redis job queue (BullMQ) mein offload karo!',
        snippet: `import { Worker } from "node:worker_threads";\n// Run heavy CPU job outside the main HTTP Event Loop!`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Production Express API Skeleton (Security + Middleware + Graceful Shutdown)',
        language: 'javascript',
        explanation: 'Clean Node.js backend structure jise interviewer dekhte hi senior approve kare:',
        code: `import express from "express";

const app = express();
app.use(express.json({ limit: "500kb" })); // Prevent payload memory DoS

// 1. Auth Middleware
function requireApiKey(req, res, next) {
  if (req.headers["x-api-key"] !== process.env.API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

// 2. Async Route with clean error forwarding
app.get("/api/health", (req, res) => res.json({ ok: true, uptime: process.uptime() }));

app.post("/api/orders", requireApiKey, async (req, res, next) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || qty < 1) return res.status(400).json({ error: "Invalid order" });
    res.status(201).json({ orderId: "ORD-109", productId, qty });
  } catch (err) {
    next(err);
  }
});

// 3. Global Error Middleware (4 args!)
app.use((err, req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

const server = app.listen(4000, () => console.log("API listening on :4000"));
process.on("SIGTERM", () => server.close(() => process.exit(0)));`,
      },
    ],
    quiz: [
      {
        q: 'Node.js API request handler ke andar `fs.readFileSync()` ya heavy synchronous `for` loop chalana kyun dangerous hai?',
        options: [
          'Disk kharab hoti hai',
          'Node.js ka single main Event Loop block ho jata hai, jisse baqi SAARE connected users ki requests ruk jaati hain',
          'Package.json delete hota hai',
          'HTTPS band ho jata hai',
        ],
        answerIndex: 1,
        explanation: 'Single-threaded Event Loop non-blocking async I/O par rely karta hai; sync blocking sab users ko hang kar deti hai.',
      },
      {
        q: 'Express mein Global Error Handler middleware ki pehchan kya hoti hai?',
        options: [
          '2 parameters `(req, res)`',
          '3 parameters `(req, res, next)`',
          '4 parameters `(err, req, res, next)`',
          '1 parameter `(app)`',
        ],
        answerIndex: 2,
        explanation: 'Express exactly 4-parameter signature `(err, req, res, next)` dekh kar usay error-handling middleware treat karta hai.',
      },
    ],
  },
];
