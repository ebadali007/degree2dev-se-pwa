export const ELECTIVES_DEEP_1 = {
  'design-patterns': {
    whyInvented:
      'Developers baar-baar same architectural headaches (object creation coupling, incompatible external APIs, tangled event notifications) ko naye sire se hal karte the. Gang of Four (1994) ne 23 battle-tested object interaction blueprints catalog kiye taake teams common vocabulary aur decoupling rules use karein.',
    underTheHood:
      'Har Design Pattern **Encapsulate What Varies** principle par kaam karta hai! Creational patterns (Factory, Builder, Singleton) `new ConcreteClass()` instantiation dependency hide karte hain; Structural patterns (Adapter, Decorator, Facade) interfaces wrap/translate karte hain; Behavioral patterns (Observer, Strategy, State) runtime par control flow aur algorithms dynamically swap karte hain.',
    stepByStepTrace: `[Checkout] --emits("PAID")--> [EventBus Observer Map]
                                   ├──> [EmailListener]
                                   ├──> [InventoryListener]
                                   └──> [AnalyticsListener] (Checkout doesn't know any of them!)`,
    concepts: [
      {
        name: 'Observer vs Pub/Sub vs WordPress Hooks',
        mentalModel: 'YouTube channel subscribe karna: Creator har subscriber ko alag call nahi karta — bas video upload (emit) karta hai aur sab subscribers ko alert mil jata hai.',
        howItWorks:
          'Direct call `sendEmail(); updateStock();` Checkout ko har subsystem se tightly couple karta hai. Observer pattern callbacks ek priority registry mein store karta hai; emit hone par loop har registered handler chalata hai (`WP_Hook` priority tree aur DOM `addEventListener` literal examples hain!).',
        exampleTrace: 'Add/remove WhatsApp notifier in 1 line without modifying `CheckoutService.js`!',
      },
      {
        name: 'Strategy vs Adapter vs Decorator',
        mentalModel: 'Strategy = Engine badalna (Petrol/Electric). Adapter = US 2-pin plug ko UK 3-pin socket mein lagana. Decorator = Coffee + Milk + Caramel wrappers bina Coffee class badle.',
        howItWorks:
          'Strategy same interface par multiple interchangeable algorithms swap karta hai. Adapter incompatible external API shape ko tumhare clean internal interface mein convert karta hai. Decorator same interface implement karke pre/post behavior wrap karta hai (Axios interceptors, middleware).',
        exampleTrace: 'Adapter protects 20 React components when WooCommerce API changes field `regular_price` -> `price_pkr`!',
      },
    ],
    misconceptions: [
      {
        myth: 'Singleton pattern har jagah database/state ke liye best hota hai.',
        truth: 'Global mutable Singleton hidden global state banata hai jo parallel unit tests aur SSR request isolation (Next.js!) mein cross-user data leak aur race conditions create kar sakta hai!',
      },
    ],
  },
  'software-testing-qa': {
    whyInvented:
      'Code jitna bada hota hai, ek fix karne par purane features silently break hone (Regression) ka chance exponentially badhta hai. Automated QA & Test Engineering determinism, mocking aur regression shields build karti hai.',
    underTheHood:
      'Test Runner (Vitest/Jest/Playwright) har test ko isolated clean environment mein chalata hai, external non-deterministic I/O (System Clock, Network `fetch`, Random IDs) ko **Test Doubles** se replace karta hai taake test 1,000 baar chalne par bhi zero flakiness de! Playwright browser DevTools Protocol (CDP) par headless Chromium spawn karke real clicks, network intercepts aur layout paint assert karta hai.',
    stepByStepTrace: `[Unit Test]: Mock API/Clock -> Call pure function -> Assert exact output (~2ms)
[Integration]: Spin Ephemeral Test DB -> Run SQL + Handler -> Assert DB state (~80ms)
[E2E Smoke]: Headless Browser -> Real Checkout Click -> Assert Confirmation URL (~1.5s)`,
    concepts: [
      {
        name: 'Flaky Tests & Deterministic Isolation',
        mentalModel: 'Jo test kabhi pass aur kabhi fail ho, woh developer trust khatam kar deta hai aur log CI red ignore karna shuru kar dete hain.',
        howItWorks:
          'Flakiness ke 3 causes hain: Real network dependency, `Date.now()` / timing sleeps (`wait(500)`), aur shared DB state between tests. Fix: Fake timers (`vi.useFakeTimers()`), Playwright auto-waiting locators, aur per-test DB transaction rollback!',
        exampleTrace: 'Use `await expect(locator).toBeVisible()` instead of hardcoded `sleep(2000)`!',
      },
    ],
    misconceptions: [
      {
        myth: '100% E2E browser tests likh lene se Unit tests ki zaroorat nahi rehti.',
        truth: 'E2E tests slow, brittle (CSS selector badla toh fail!) aur root cause localize karne mein mushkil hote hain — 70% fast Unit tests + 20% Integration + 10% E2E Pyramid best balance deta hai.',
      },
    ],
  },
  'se-economics': {
    whyInvented:
      'Technical teams aksar server pennies bachane ke chakkar mein hazaron dollars ke engineering hours waste karti hain (ya maintenance cost ignore karke cheap v1 hacks leti hain). SE Economics **Total Cost of Ownership (TCO)** aur **COCOMO II** cost modeling se decisions quantify karti hai.',
    underTheHood:
      'COCOMO II effort equation $\\text{PM} = A \\times (\\text{Size})^E$ dikhata hai ke agar team cohesion aur architecture risk maturity kam ho toh exponent $E$ badh kar effort non-linearly explode karta hai! **Technical Debt Interest** literally har sprint ki velocity ghatata hai: agar 1 hour hack har mahine 3 extra debugging hours maange, toh 4 months mein us hack ka interest principal se bada ho jata hai!',
    stepByStepTrace: `Decision: Build Custom Auth (80 hrs @ $30/hr = $2,400 + ongoing security maintenance)
vs Managed Auth ($25/mo = $300/yr + 4 hrs integration = $120)
Year 1 TCO: Custom >= $2,400+ vs Managed = $420 (+ saved 76 hrs to build core features!)`,
    concepts: [
      {
        name: 'TCO, Sunk Cost Fallacy & Technical Debt Payoff Time',
        mentalModel: 'Agar 3 mahine kharab rasta chal chuke ho aur ab pata chala aage khai hai, toh "3 mahine zaya ho jayenge" soch kar aage mat koodo — wahin ruko (**Sunk Cost Fallacy**)!',
        howItWorks:
          'Refactor tab justify hota hai jab expected future time saved > refactor time. Low-churn code jo kabhi edit nahi hota usay refactor karne ka ROI 0 hai; high-churn checkout/dashboard files clean karne ka ROI massive hota hai.',
        exampleTrace: 'Calculate Break-Even: Refactor = 8 hrs; saves 2 hrs/sprint -> Pays back in 4 sprints!',
      },
    ],
    misconceptions: [
      {
        myth: 'Open-source self-hosted software "free" hota hai.',
        truth: 'License $0 hoti hai, lekin setup, backups, security upgrades, downtime aur DevOps hours uski asli TCO banate hain.',
      },
    ],
  },
  'spm-elective': {
    whyInvented:
      'Multi-team software projects mein schedule variance aur scope ambiguity silently accumulate hoti hain jab tak launch week par panic na phat jaye. Advanced SPM **Earned Value Management (EVM)** aur **Empirical Velocity** se early warning radar deta hai.',
    underTheHood:
      'EVM 3 metrics compare karta hai: **PV** (Planned Value — aaj tak kitna kaam hona tha), **EV** (Earned Value — actually kitna verified "Done" kaam hua), **AC** (Actual Cost/Hours spent). **SPI = EV / PV** (`< 1.0` = behind schedule!) aur **CPI = EV / AC** (`< 1.0` = over budget!). Aur Sprint Velocity sirf **100% DoD-passed** stories count karti hai — aadhe finished tickets ko 0 points milte hain!',
    stepByStepTrace: `Week 4 Check: Planned = 40 pts (PV), Actually Done = 30 pts (EV), Hours burned = 45 pts worth (AC)
  SPI = 30/40 = 0.75 (25% behind schedule!)
  CPI = 30/45 = 0.67 (Over budget -> Trigger scope cut or risk mitigation TODAY, not at Week 12!)`,
    concepts: [
      {
        name: 'Earned Value (SPI / CPI) vs Fake "% Complete"',
        mentalModel: '"90% complete" 4 mahine rehne ke bajaye binary check: "Shipped to Staging & Tested = 100%, warna 0%!"',
        howItWorks:
          'Half-done features value 0 dete hain aur merge conflicts badhate hain. Story points ko tiny 1–2 day vertical slices mein todne se SPI aur velocity har haftay sach dikhati hain.',
        exampleTrace: 'Split "Build Admin Panel (21 pts)" into 5 shippable 2-3 pt stories so burn-down moves daily!',
      },
    ],
    misconceptions: [
      {
        myth: 'Story Points badhane se team zyada fast kaam kar rahi hoti hai.',
        truth: 'Velocity sirf team ki internal planning calibration tool hai — cross-team comparison ya manager target banane par log bas points inflate kar dete hain (**Goodhart’s Law**).',
      },
    ],
  },
  'formal-methods': {
    whyInvented:
      'Testing sirf sample cases check karti hai — Edsger Dijkstra ne kaha tha: "Testing shows the presence of bugs, never their absence." Mission-critical software (aviation, banks, distributed locks) mein mathematical proof chahiye ke invalid states kabhi reachable hi nahi hain.',
    underTheHood:
      'Formal languages (**Z Notation**, **TLA+**, **Alloy**) First-Order Predicate Logic aur Set Theory par **State Schemas** aur **State Invariants** define karti hain. Every state transition operation ko proof obligation fulfill karni hoti hai: `{Precondition ∧ Invariant} Operation {Postcondition ∧ Invariant}`. Modern Type Systems (TypeScript Discriminated Unions + `never`, Rust Borrow Checker, TLA+ model checking) isi formal proof engine ko compiler aur CI mein laate hain!',
    stepByStepTrace: `Z State Invariant: total_funds = sum(balances) AND ∀b ∈ balances: b >= 0
Transfer(from, to, amt):
  Precondition: amt > 0 ∧ balances[from] >= amt
  Postcondition: balances'[from] = balances[from] - amt, balances'[to] = balances[to] + amt
  Proof: Sum unchanged, non-negative preserved!`,
    concepts: [
      {
        name: 'Pre/Post-Conditions & Loop/State Invariants',
        mentalModel: 'Invariant = woh qanoon jo game ke HAR move ke baad bhi sach rahe (e.g. Chess mein har side par max 1 King hamesha rahega!).',
        howItWorks:
          'Agar koi operation Precondition satisfy hone par chalta hai aur Postcondition + Invariant hold karta hai, toh bug mathematically impossible ho jata hai. TypeScript mein non-empty arrays, branded types (`PositivePkr`), aur exhaustive `never` switches lightweight invariants enforce karte hain.',
        exampleTrace: 'Branded/validated schema at API edge + exhaustive switch = zero invalid internal states!',
      },
    ],
    misconceptions: [
      {
        myth: 'Formal Methods sirf Z-notation paper exams ke liye hain, modern web mein use nahi hote.',
        truth: 'AWS S3 aur DynamoDB ke distributed consensus protocols TLA+ formal verification se check hote hain, aur TypeScript strict mode literally lightweight formal type verification hai.',
      },
    ],
  },
  'software-architecture': {
    whyInvented:
      '10K+ concurrent requests par single DB/monolith ke bottlenecks samne aate hain (lock contention, slow external calls, stale caches). Advanced Architecture scalable topologies (CQRS, Event Sourcing, Multi-tier Caching, Hexagonal Ports & Adapters) define karti hai.',
    underTheHood:
      'High-scale web systems **Read/Write Asymmetry** par design hote hain (aksar 95% reads vs 5% writes!). **CQRS** Read queries (optimized views/replicas/Redis) aur Write commands (strict normalized ACID DB) ko separate karta hai. **Cache-Aside Pattern** pehle Redis check karta hai; miss hone par DB se laa kar TTL ke saath populate karta hai — lekin **Cache Stampede** (sab cache ek second expire aur 5,000 requests DB par!) se bachne ke liye mutex/early-revalidation lagate hain!',
    stepByStepTrace: `[Write Command]: Checkout -> Primary ACID SQL -> Emits ORDER_PAID event
                                                        │
[Async Worker]:  Updates Redis Summary + Pre-aggregated Read View
                                                        │
[Read Query]:    Analytics Dashboard reads pre-aggregated cache in 2ms (Zero lock on checkout!)`,
    concepts: [
      {
        name: 'Hexagonal Architecture (Ports & Adapters)',
        mentalModel: 'Laptop mein USB-C Port ek standard hai — tum keyboard, pendrive ya monitor koi bhi Adapter laga sakte ho bina motherboard badle.',
        howItWorks:
          'Core Domain sirf clean Interfaces (**Ports**, e.g. `OrderRepo`, `Mailer`) define karta hai. Concrete Postgres, WordPress REST, ya SendGrid implementations **Adapters** hain jo bahar se plug hote hain. Testing mein in-memory fake adapter plug karke milliseconds mein poora business core test hota hai!',
        exampleTrace: 'Swap `StripeAdapter` -> `JazzCashAdapter` or `LocalMockAdapter` with 0 lines changed in `OrderCore`!',
      },
    ],
    misconceptions: [
      {
        myth: 'Microservices lagane se har app automatically fast aur scalable ho jati hai.',
        truth: 'Har in-process function call ko HTTP network call mein badalne se latency, serialization overhead, partial failures aur debugging difficulty badh jati hai unless team/scale justify kare.',
      },
    ],
  },
  'sqe-elective': {
    whyInvented:
      'Teams aksar blind coding karti hain jahan production outages se hi bugs ka pata chalta hai. Advanced SQE **DORA Metrics**, **Observability (Logs/Metrics/Traces)** aur **Automated CI Quality Gates** se engineering delivery ko measurable aur reliable banati hai.',
    underTheHood:
      'Static analyzers source code ko **AST (Abstract Syntax Tree)** mein parse karke patterns detect karte hain (e.g., unused hooks, unsafe `innerHTML`, missing `await`, high Cyclomatic Complexity) BEFORE runtime. **Distributed Tracing** ek unique `X-Request-Id` / `traceparent` header Frontend -> API -> Service -> SQL query tak carry karta hai taake 504 timeout ki exact slow line 10 seconds mein dikh jaye!',
    stepByStepTrace: `[Browser Req trace-id=abc] -> [Next API (12ms)] -> [WP/SQL Service (4,100ms!)] -> Bottleneck Pinpointed!`,
    concepts: [
      {
        name: 'Three Pillars of Observability (Logs, Metrics, Traces)',
        mentalModel: 'Metrics = Car speedometer ("slow ho rahi hai!"). Traces = X-ray ("engine ke piston #3 mein masla hai!"). Logs = Black-box flight recorder ("exact error message").',
        howItWorks:
          'Sirf `console.log("error")` production mein bekaar hota hai. Structured JSON logs (`{ level, requestId, userId, durationMs }`), time-series metrics (P95 latency, error rate %), aur distributed traces incident MTTR ghanton se minutes mein le aate hain.',
        exampleTrace: 'Always log structured context + `requestId`, NEVER passwords/tokens!',
      },
    ],
    misconceptions: [
      {
        myth: 'QA team ka kaam developer ke baad bugs dhoondhna hai.',
        truth: 'Quality build-time par AST checks, code review, type safety aur unit tests ke zariye developer workflow ke andar hoti hai.',
      },
    ],
  },
  'sre-elective': {
    whyInvented:
      'Complex enterprise apps mein dozens of stakeholders conflicting goals rakhte hain — vague words ("scalable, secure, intuitive") endless rework aur disputes paida karte hain. Advanced SRE Goal-Oriented Modeling (KAOS / i*) aur Non-Ambiguous Validation techniques deti hai.',
    underTheHood:
      'Requirements ambiguity 3 tarah ki hoti hai: **Lexical** (same word, 2 meanings), **Syntactic** ("A and B or C" precedence), **Pragmatic** (different stakeholder mental models). Har requirement par **SMART + Testability Filter** lagane se ("User gets feedback in <= 200ms" vs "System is fast") direct automated acceptance tests generate ho sakte hain.',
    stepByStepTrace: `Stakeholder Goal ("Stop Bot Abuse") vs ("Keep Guest Signup 1-Tap")
  -> Conflict Tree Analysis -> Progressive Friction Solution:
     Normal Guests: 0 friction | High-Risk IP/Burst (>5 req/min): Turnstile / OTP challenge!`,
    concepts: [
      {
        name: 'Goal-Oriented Conflict Resolution',
        mentalModel: 'Do log ek hi santre (orange) ke liye ladh rahe the — poochne par pata chala ek ko juice chahiye aur doosre ko cake ke liye chilka!',
        howItWorks:
          'Jab Marketing aur Security clash karein, toh unke proposed UI solutions chorr kar root goals compare karo — aksar risk-based progressive rules dono goals 100% satisfy kar dete hain.',
        exampleTrace: 'Allow guest browse/cart frictionless; trigger OTP verification only above high-risk threshold!',
      },
    ],
    misconceptions: [
      {
        myth: 'SRS ek baar sign ho jaye toh phir kabhi change nahi ho sakti.',
        truth: 'Living specs prioritize aur evolve hoti hain — bas har change impact-analyzed aur tracked hota hai.',
      },
    ],
  },
};
