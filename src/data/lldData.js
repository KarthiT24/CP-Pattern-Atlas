// Chapter 29: Low-Level Design (LLD), SOLID Principles, Design Patterns & Machine Coding
// Syncs dynamically with the global Rust / Java / Python workspace language switcher!

export const DESIGN_PATTERNS_DATA = [
  {
    id: 'strategy',
    name: 'Strategy Pattern',
    category: 'Behavioral',
    summary: 'Encapsulate interchangeable algorithms behind a clean interface/trait so you swap behavior at runtime without ugly `if/else` chains.',
    useCases: 'Payment gateways (Stripe/UPI/Crypto), Parking fee calculators, Ride surge pricing, Compression codecs.',
    code: {
      rust: `trait PayStrategy { fn pay(&self, cents: u64); }
struct CardPay;
impl PayStrategy for CardPay { fn pay(&self, c: u64) { println!("Card: {c}"); } }
struct Checkout<'a> { strat: &'a dyn PayStrategy }
impl<'a> Checkout<'a> { fn run(&self, c: u64) { self.strat.pay(c); } }`,
      java: `interface PayStrategy { void pay(long cents); }
class CardPay implements PayStrategy {
    public void pay(long c) { System.out.println("Card: " + c); }
}
class Checkout {
    private final PayStrategy strat;
    Checkout(PayStrategy s) { this.strat = s; }
    void run(long c) { strat.pay(c); }
}`,
      python: `from typing import Protocol
class PayStrategy(Protocol):
    def pay(self, cents: int) -> None: ...
class CardPay:
    def pay(self, cents: int) -> None: print(f"Card: {cents}")
class Checkout:
    def __init__(self, strat: PayStrategy): self.strat = strat
    def run(self, cents: int): self.strat.pay(cents)`,
      cpp: `struct PayStrategy { virtual void pay(long long cents) = 0; virtual ~PayStrategy() = default; };
struct CardPay : PayStrategy { void pay(long long c) override { cout << "Card: " << c << '\\n'; } };
struct Checkout {
    PayStrategy& strat;
    void run(long long c) { strat.pay(c); }
};`,
    },
  },
  {
    id: 'factory',
    name: 'Factory Method',
    category: 'Creational',
    summary: 'Centralize object instantiation behind a factory function/class so callers depend only on the abstract interface, not concrete constructors.',
    useCases: 'Notification channels (Email/SMS/Push), Vehicle creation in Parking Lot, Database driver selection.',
    code: {
      rust: `trait Notifier { fn send(&self, msg: &str); }
struct Email; impl Notifier for Email { fn send(&self, m: &str) { println!("Email: {m}"); } }
struct Sms;   impl Notifier for Sms   { fn send(&self, m: &str) { println!("SMS: {m}"); } }
fn create_notifier(kind: &str) -> Box<dyn Notifier> {
    match kind { "sms" => Box::new(Sms), _ => Box::new(Email) }
}`,
      java: `interface Notifier { void send(String msg); }
class NotifierFactory {
    static Notifier create(String kind) {
        return switch (kind) {
            case "sms" -> msg -> System.out.println("SMS: " + msg);
            default -> msg -> System.out.println("Email: " + msg);
        };
    }
}`,
      python: `def create_notifier(kind: str):
    if kind == "sms":
        return lambda msg: print(f"SMS: {msg}")
    return lambda msg: print(f"Email: {msg}")`,
      cpp: `struct Notifier { virtual void send(const string& msg) = 0; virtual ~Notifier() = default; };
struct Email : Notifier { void send(const string& m) override { cout << "Email: " << m; } };
struct Sms   : Notifier { void send(const string& m) override { cout << "SMS: " << m; } };
unique_ptr<Notifier> createNotifier(const string& kind) {
    return kind == "sms" ? make_unique<Sms>() : make_unique<Email>();
}`,
    },
  },
  {
    id: 'observer',
    name: 'Observer (Pub / Sub)',
    category: 'Behavioral',
    summary: 'Maintain a list of subscribers and broadcast events automatically whenever state changes — decoupling publishers from listeners.',
    useCases: 'Stock ticker alerts, OrderPlaced → Email + Inventory + Analytics, UI reactive state.',
    code: {
      rust: `struct EventBus { subs: Vec<Box<dyn Fn(&str)>> }
impl EventBus {
    fn subscribe(&mut self, f: impl Fn(&str) + 'static) { self.subs.push(Box::new(f)); }
    fn publish(&self, evt: &str) { for s in &self.subs { s(evt); } }
}`,
      java: `interface Listener { void onEvent(String evt); }
class EventBus {
    private final List<Listener> subs = new ArrayList<>();
    void subscribe(Listener l) { subs.add(l); }
    void publish(String evt) { subs.forEach(l -> l.onEvent(evt)); }
}`,
      python: `class EventBus:
    def __init__(self): self._subs = []
    def subscribe(self, fn): self._subs.append(fn)
    def publish(self, evt: str):
        for fn in self._subs: fn(evt)`,
      cpp: `struct EventBus {
    vector<function<void(const string&)>> subs;
    void subscribe(function<void(const string&)> fn) { subs.push_back(move(fn)); }
    void publish(const string& evt) { for (auto& fn : subs) fn(evt); }
};`,
    },
  },
  {
    id: 'builder',
    name: 'Builder Pattern',
    category: 'Creational',
    summary: 'Construct complex immutable objects with many optional fields step-by-step instead of error-prone 9-argument constructors.',
    useCases: 'HTTP Request builders, SQL Query builders, Configuration structs, ThreadPool options.',
    code: {
      rust: `#[derive(Default)]
struct HttpReqBuilder { url: String, timeout_ms: u64, retries: u8 }
impl HttpReqBuilder {
    fn url(mut self, u: &str) -> Self { self.url = u.into(); self }
    fn timeout(mut self, ms: u64) -> Self { self.timeout_ms = ms; self }
    fn retries(mut self, r: u8) -> Self { self.retries = r; self }
}`,
      java: `HttpReq req = new HttpReq.Builder("https://api.app")
    .timeoutMs(3000)
    .retries(2)
    .build();`,
      python: `from dataclasses import dataclass
@dataclass(frozen=True)
class HttpReq:
    url: str
    timeout_ms: int = 3000
    retries: int = 2`,
      cpp: `struct HttpReqBuilder {
    string url; uint64_t timeout_ms = 3000; int retries = 2;
    HttpReqBuilder& setUrl(string u) { url = move(u); return *this; }
    HttpReqBuilder& setTimeout(uint64_t ms) { timeout_ms = ms; return *this; }
    HttpReqBuilder& setRetries(int r) { retries = r; return *this; }
};`,
    },
  },
];

export const SOLID_PRINCIPLES = [
  {
    letter: 'S',
    name: 'Single Responsibility (SRP)',
    tagline: 'One class/module should have only ONE reason to change.',
    badDesc: 'A `UserService` that hashes passwords, runs SQL queries, AND sends SMTP welcome emails.',
    goodDesc: 'Split into `UserRepo` (storage), `PasswordHasher` (auth), and `EmailSender` (notifications).',
    code: {
      rust: `// Clean SRP: compose small focused structs/traits
struct UserRepo;
struct Emailer;
struct Registration<'a> { repo: &'a UserRepo, mail: &'a Emailer }`,
      java: `// Clean SRP: inject focused collaborators
class RegistrationService {
    private final UserRepo repo;
    private final EmailSender mailer;
    RegistrationService(UserRepo r, EmailSender m) { repo = r; mailer = m; }
}`,
      python: `# Clean SRP: each collaborator owns one concern
class RegistrationService:
    def __init__(self, repo, mailer):
        self.repo = repo
        self.mailer = mailer`,
      cpp: `// Clean SRP: compose small focused collaborators
struct UserRepo {};
struct Emailer {};
struct RegistrationService { UserRepo& repo; Emailer& mail; };`,
    },
  },
  {
    letter: 'O',
    name: 'Open / Closed (OCP)',
    tagline: 'Open for extension, closed for modifying battle-tested core code.',
    badDesc: 'Editing a giant `if (type == "VIP") ... else if (type == "FESTIVAL")` inside `Cart.total()` for every new promo.',
    goodDesc: 'Define a `DiscountRule` trait/interface and plug in new promo types without touching `Cart`!',
    code: {
      rust: `trait Discount { fn apply(&self, total: f64) -> f64; }
struct VipDiscount;
impl Discount for VipDiscount { fn apply(&self, t: f64) -> f64 { t * 0.85 } }`,
      java: `interface Discount { double apply(double total); }
class VipDiscount implements Discount {
    public double apply(double t) { return t * 0.85; }
}`,
      python: `class VipDiscount:
    def apply(self, total: float) -> float:
        return total * 0.85`,
      cpp: `struct Discount { virtual double apply(double total) const = 0; virtual ~Discount() = default; };
struct VipDiscount : Discount { double apply(double t) const override { return t * 0.85; } };`,
    },
  },
  {
    letter: 'L',
    name: 'Liskov Substitution (LSP)',
    tagline: 'Any subtype must honor the contract of its base type without surprise exceptions.',
    badDesc: '`Square extends Rectangle` overriding `setWidth()` to also change height — breaking callers that assert `area == w * h`.',
    goodDesc: 'Use a clean `Shape` interface with `area()` instead of forcing broken inheritance.',
    code: {
      rust: `trait Shape { fn area(&self) -> f64; }
struct Rect { w: f64, h: f64 }
struct Square { side: f64 }
impl Shape for Square { fn area(&self) -> f64 { self.side * self.side } }`,
      java: `interface Shape { double area(); }
record Rect(double w, double h) implements Shape { public double area() { return w * h; } }
record Square(double s) implements Shape { public double area() { return s * s; } }`,
      python: `class Square:
    def __init__(self, side: float): self.side = side
    def area(self) -> float: return self.side * self.side`,
      cpp: `struct Shape { virtual double area() const = 0; virtual ~Shape() = default; };
struct Rect   : Shape { double w, h; double area() const override { return w * h; } };
struct Square : Shape { double s;    double area() const override { return s * s; } };`,
    },
  },
  {
    letter: 'I',
    name: 'Interface Segregation (ISP)',
    tagline: 'Prefer small focused interfaces over one bloated "God Interface".',
    badDesc: 'A `Worker` interface forcing `RobotWorker` to implement `eatLunch()` with `throw UnsupportedOperationException`.',
    goodDesc: 'Split into `Workable` and `Eatable` so every type implements only what it actually supports.',
    code: {
      rust: `trait Workable { fn work(&self); }
trait Eatable  { fn eat(&self); }
struct Robot;
impl Workable for Robot { fn work(&self) {} } // No dummy eat()!`,
      java: `interface Workable { void work(); }
interface Eatable  { void eat(); }
class Robot implements Workable { public void work() {} }`,
      python: `class Workable(Protocol):
    def work(self) -> None: ...
class Robot:
    def work(self) -> None: pass`,
      cpp: `struct Workable { virtual void work() = 0; virtual ~Workable() = default; };
struct Eatable  { virtual void eat()  = 0; virtual ~Eatable()  = default; };
struct Robot : Workable { void work() override {} }; // No dummy eat()!`,
    },
  },
  {
    letter: 'D',
    name: 'Dependency Inversion (DIP)',
    tagline: 'High-level business logic depends on abstractions, not concrete DB/API drivers.',
    badDesc: '`OrderService` instantiating `new PostgresClient()` directly inside its constructor — impossible to unit test!',
    goodDesc: 'Accept an `OrderStore` trait/interface via Dependency Injection so tests pass an in-memory mock.',
    code: {
      rust: `trait OrderStore { fn save(&self, id: u64); }
struct OrderService<S: OrderStore> { store: S } // Zero-cost static dispatch!`,
      java: `interface OrderStore { void save(long id); }
class OrderService {
    private final OrderStore store;
    OrderService(OrderStore store) { this.store = store; }
}`,
      python: `class OrderService:
    def __init__(self, store: OrderStore):
        self.store = store`,
      cpp: `struct OrderStore { virtual void save(uint64_t id) = 0; virtual ~OrderStore() = default; };
struct OrderService { OrderStore& store; }; // Depend on abstraction, not concrete DB!`,
    },
  },
];

export const MACHINE_CODING_BLUEPRINTS = [
  {
    id: 'parking-lot',
    title: '1. Multi-Floor Parking Lot System',
    entities: ['ParkingLot', 'Floor[]', 'ParkingSpot (Compact/Large/EV)', 'Ticket', 'PricingStrategy'],
    concurrency: 'Lock per spot (`AtomicBool` / row lock) during entry allocation so two cars never get assigned the exact same slot!',
    edgeCases: 'Lot full per vehicle size, lost ticket flat penalty, EV charger surcharge via Strategy Pattern.',
    skeleton: {
      rust: `enum VehicleType { Bike, Car, Truck }
struct Ticket { id: u64, spot_id: usize, entered_at: u64 }
trait SpotAllocator { fn allocate(&mut self, v: VehicleType) -> Option<usize>; }`,
      java: `enum VehicleType { BIKE, CAR, TRUCK }
record Ticket(String id, int spotId, Instant entryTime) {}
interface PricingStrategy { long computeCents(Ticket t, Instant exit); }`,
      python: `from enum import Enum
class VehicleType(Enum): BIKE, CAR, TRUCK = 1, 2, 3
class ParkingLot:
    def park(self, vehicle_type: VehicleType) -> "Ticket": ...
    def exit(self, ticket_id: str) -> float: ...`,
      cpp: `enum class VehicleType { Bike, Car, Truck };
struct Ticket { string id; int spotId; long long enteredAt; };
struct SpotAllocator { virtual optional<int> allocate(VehicleType v) = 0; virtual ~SpotAllocator() = default; };`,
    },
  },
  {
    id: 'lru-cache',
    title: '2. O(1) Thread-Safe LRU Cache',
    entities: ['HashMap<Key, NodeRef>', 'DoublyLinkedList (Head=MRU, Tail=LRU)', 'Capacity Guard', 'Mutex / RwLock'],
    concurrency: 'Wrap `get()` & `put()` in a coarse `Mutex` (or shard into 16 striped buckets by `hash(key) % 16` for high concurrency!).',
    edgeCases: 'Updating an existing key must NOT increase size; evict `tail.prev` when `size > cap`; handle `capacity == 0`.',
    skeleton: {
      rust: `// HashMap<K, usize> + Vec<Node> arena (no unsafe pointers needed!)
struct Node { key: i32, val: i32, prev: usize, next: usize }
struct LruCache { cap: usize, map: std::collections::HashMap<i32, usize>, nodes: Vec<Node> }`,
      java: `class LRUCache {
    private final int cap;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0), tail = new Node(0, 0);
    // get(k): moveToHead(node); put(k,v): insertHead + evict tail.prev if > cap
}`,
      python: `from collections import OrderedDict
class LRUCache:
    def __init__(self, cap: int):
        self.cap, self.cache = cap, OrderedDict()
    def get(self, key: int) -> int:
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]`,
      cpp: `struct LRUCache {
    int cap;
    list<pair<int, int>> dll;
    unordered_map<int, list<pair<int, int>>::iterator> map;
    // get(k): splice to dll.begin(); put(k,v): emplace_front + evict dll.back()
};`,
    },
  },
  {
    id: 'elevator',
    title: '3. Smart Multi-Elevator Controller',
    entities: ['ElevatorDispatcher', 'ElevatorCar (IDLE/UP/DOWN)', 'MinHeap(UpStops) + MaxHeap(DownStops)', 'DispatchStrategy'],
    concurrency: 'Event loop per elevator car + thread-safe request queue; LOOK/SCAN algorithm avoids starvation of top/bottom floors.',
    edgeCases: 'Weight overload sensor, emergency stop override, hall call direction matching.',
    skeleton: {
      rust: `enum Direction { Up, Down, Idle }
struct Elevator { id: usize, floor: i32, dir: Direction, up_stops: std::collections::BTreeSet<i32> }`,
      java: `enum Direction { UP, DOWN, IDLE }
class ElevatorCar {
    int currentFloor;
    Direction dir = Direction.IDLE;
    TreeSet<Integer> upStops = new TreeSet<>(), downStops = new TreeSet<>();
}`,
      python: `import heapq
class ElevatorCar:
    def __init__(self, car_id: int):
        self.car_id, self.floor, self.dir = car_id, 0, "IDLE"
        self.up_stops, self.down_stops = [], []`,
      cpp: `enum class Direction { Up, Down, Idle };
struct ElevatorCar {
    int id, floor = 0;
    Direction dir = Direction::Idle;
    set<int> upStops, downStops;
};`,
    },
  },
  {
    id: 'splitwise',
    title: '4. Splitwise Group Expense & Debt Simplifier',
    entities: ['User', 'Group', 'Expense', 'SplitStrategy (Equal / Exact / Percent)', 'BalanceSheetGraph'],
    concurrency: 'Store money in integer CENTS (`i64`/`long`) — NEVER floating-point `float`/`double` — and handle 1-cent rounding remainders deterministically!',
    edgeCases: 'Validate `sum(splits) == totalCents`; minimize cash-flow transactions via greedy Max-Creditor ↔ Max-Debtor matching.',
    skeleton: {
      rust: `enum SplitType { Equal, Exact(Vec<i64>), Percent(Vec<u8>) }
struct Expense { paid_by: u64, amount_cents: i64, split: SplitType }`,
      java: `interface SplitStrategy { Map<String, Long> computeCents(long totalCents, List<String> users); }`,
      python: `class Expense:
    def __init__(self, paid_by: str, amount_cents: int, splits: dict[str, int]):
        assert sum(splits.values()) == amount_cents`,
      cpp: `enum class SplitType { Equal, Exact, Percent };
struct Expense { uint64_t paidBy; long long amountCents; SplitType type; vector<long long> splits; };`,
    },
  },
];

export const LLD_CHECK = {
  question: 'In a Parking Lot or Payment system, why do senior interviewers prefer the Strategy Pattern over adding `if (vehicle == "EV") ... else if (vehicle == "TRUCK")` inside the main `Checkout` class?',
  options: [
    {
      id: 'a',
      text: 'It satisfies the Open/Closed Principle — new pricing/payment rules plug in as clean separate classes/traits without modifying or risking bugs in existing Checkout logic!',
      correct: true,
    },
    {
      id: 'b',
      text: 'Because `if/else` statements cannot compile in Rust, C++, Java, or Python.',
      correct: false,
    },
  ],
  explanation: 'Composition via Strategy + Dependency Inversion keeps every rule unit-testable in isolation and scales cleanly when requirements grow mid-interview.',
};
