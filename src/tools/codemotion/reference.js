// Reference implementations are displayed, not evaluated in the browser.
export const examples={
bubble:{
'cpp':`void bubbleSort(vector<int>& a) {
    for (int end = (int)a.size() - 1; end > 0; --end) {
        for (int j = 0; j < end; ++j) {
            if (a[j] > a[j + 1])
                swap(a[j], a[j + 1]);
        }
    }
}`,
'python':`def bubble_sort(a):
    for end in range(len(a) - 1, 0, -1):
        for j in range(end):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
    return a`,
'javascript':`function bubbleSort(a) {
  for (let end = a.length - 1; end > 0; end--) {
    for (let j = 0; j < end; j++) {
      if (a[j] > a[j + 1])
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
    }
  }
  return a;
}`},
selection:{cpp:`void selectionSort(vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[m]) m = j;
        swap(a[i], a[m]);
    }
}`,python:`def selection_sort(a):
    for i in range(len(a) - 1):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j
        a[i], a[m] = a[m], a[i]
    return a`,javascript:`function selectionSort(a) {
  for (let i = 0; i < a.length - 1; i++) {
    let m = i;
    for (let j = i + 1; j < a.length; j++)
      if (a[j] < a[m]) m = j;
    [a[i], a[m]] = [a[m], a[i]];
  }
  return a;
}`},
insertion:{cpp:`void insertionSort(vector<int>& a) {
    for (int i = 1; i < (int)a.size(); i++) {
        int j = i;
        while (j > 0 && a[j - 1] > a[j]) {
            swap(a[j - 1], a[j]);
            j--;
        }
    }
}`,python:`def insertion_sort(a):
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j-1] > a[j]:
            a[j-1], a[j] = a[j], a[j-1]
            j -= 1
    return a`,javascript:`function insertionSort(a) {
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0 && a[j-1] > a[j]) {
      [a[j-1], a[j]] = [a[j], a[j-1]];
      j--;
    }
  }
  return a;
}`},
merge:{cpp:`void mergeSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, lo, mid);
    mergeSort(a, mid + 1, hi);
    vector<int> temp;
    int i = lo, j = mid + 1;
    while (i <= mid && j <= hi)
        temp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= mid) temp.push_back(a[i++]);
    while (j <= hi) temp.push_back(a[j++]);
    for (int k = 0; k < (int)temp.size(); k++)
        a[lo + k] = temp[k];
}`,python:`def merge_sort(a):
    if len(a) <= 1: return a
    mid = len(a) // 2
    left = merge_sort(a[:mid])
    right = merge_sort(a[mid:])
    i = j = 0
    out = []
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]`,javascript:`function mergeSort(a) {
  if (a.length <= 1) return a;
  const mid = Math.floor(a.length / 2);
  const L = mergeSort(a.slice(0, mid));
  const R = mergeSort(a.slice(mid));
  let i = 0, j = 0, out = [];
  while (i < L.length && j < R.length) {
    out.push(L[i] <= R[j] ? L[i++] : R[j++]);
  }
  return out.concat(L.slice(i), R.slice(j));
}`},
quick:{cpp:`void quickSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi], i = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] <= pivot) swap(a[i++], a[j]);
    swap(a[i], a[hi]);
    quickSort(a, lo, i - 1);
    quickSort(a, i + 1, hi);
}`,python:`def quick_sort(a, lo, hi):
    if lo >= hi: return
    pivot, i = a[hi], lo
    for j in range(lo, hi):
        if a[j] <= pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    quick_sort(a, lo, i - 1)
    quick_sort(a, i + 1, hi)`,javascript:`function quickSort(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return a;
  const pivot = a[hi];
  let i = lo;
  for (let j = lo; j < hi; j++) {
    if (a[j] <= pivot) {
      [a[i], a[j]] = [a[j], a[i]];
      i++;
    }
  }
  [a[i], a[hi]] = [a[hi], a[i]];
  quickSort(a, lo, i - 1);
  quickSort(a, i + 1, hi);
  return a;
}`},
binary:{cpp:`int binarySearch(const vector<int>& a, int target) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,python:`def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target: return mid
        if a[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1`,javascript:`function binarySearch(a, target) {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (a[mid] === target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`},
linear:{cpp:`int linearSearch(const vector<int>& a, int target) {
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] == target) return i;
    return -1;
}`,python:`def linear_search(a, target):
    for i, value in enumerate(a):
        if value == target:
            return i
    return -1`,javascript:`function linearSearch(a, target) {
  for (let i = 0; i < a.length; i++)
    if (a[i] === target) return i;
  return -1;
}`},
stack:{cpp:`stack<int> s;
s.push(10);
s.push(20);
int top = s.top();  // 20
s.pop();            // removes 20
bool empty = s.empty();`,python:`s = []
s.append(10)
s.append(20)
top = s[-1]  # 20
s.pop()      # removes 20
empty = not s`,javascript:`const s = [];
s.push(10);
s.push(20);
const top = s.at(-1); // 20
s.pop();              // removes 20
const empty = s.length === 0;`},
queue:{cpp:`queue<int> q;
q.push(10);
q.push(20);
int front = q.front(); // 10
q.pop();               // removes 10
bool empty = q.empty();`,python:`from collections import deque
q = deque()
q.append(10)
q.append(20)
front = q[0]   # 10
q.popleft()    # removes 10
empty = not q`,javascript:`const q = [];
let front = 0;
q.push(10, 20);
const first = q[front++]; // 10
// Advancing front avoids shifting elements.
const empty = front === q.length;`},
linked:{cpp:`struct Node {
    int value;
    Node* next;
};
Node* head = new Node{20, nullptr};
head = new Node{10, head};
Node* old = head;
head = head->next;
delete old;
delete head;`,python:`class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

head = Node(20)
head = Node(10, head)
head = head.next`,javascript:`class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}
let head = new Node(20);
head = new Node(10, head);
head = head.next;`},
array:{cpp:`int a[] = {12, 8, 25, 19};
for (int i = 0; i < 4; i++)
    cout << a[i] << " ";
a[0] = a[0] + 1;`,python:`a = [12, 8, 25, 19]
for i in range(len(a)):
    print(a[i])
a[0] += 1`,javascript:`const a = [12, 8, 25, 19];
for (let i = 0; i < a.length; i++)
  console.log(a[i]);
a[0] += 1;`},
bfs:{cpp:`void bfs(const vector<vector<int>>& adj, int start) {
    vector<bool> seen(adj.size(), false);
    queue<int> q;
    q.push(start);
    seen[start] = true;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : adj[u]) {
            if (!seen[v]) {
                seen[v] = true;
                q.push(v);
            }
        }
    }
}`,python:`from collections import deque
def bfs(adj, start):
    seen = {start}
    q = deque([start])
    while q:
        u = q.popleft()
        print(u)
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)`,javascript:`function bfs(adj, start) {
  const q = [start], seen = new Set([start]);
  for (let i = 0; i < q.length; i++) {
    const u = q[i];
    console.log(u);
    for (const v of adj[u]) {
      if (!seen.has(v)) {
        seen.add(v);
        q.push(v);
      }
    }
  }
}`},
dfs:{cpp:`void dfs(const vector<vector<int>>& adj, int u,
         vector<bool>& seen) {
    seen[u] = true;
    cout << u << " ";
    for (int v : adj[u])
        if (!seen[v]) dfs(adj, v, seen);
}`,python:`def dfs(adj, u, seen):
    seen.add(u)
    print(u)
    for v in adj[u]:
        if v not in seen:
            dfs(adj, v, seen)`,javascript:`function dfs(adj, u, seen = new Set()) {
  seen.add(u);
  console.log(u);
  for (const v of adj[u])
    if (!seen.has(v)) dfs(adj, v, seen);
}`},
recursion:{cpp:`long long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
// Call with small nonnegative n.`,python:`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)`,javascript:`function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`},
class:{cpp:`class Student {
public:
    string name;
    int score;
    Student(string n, int s) : name(n), score(s) {}
};
Student a("Ali", 80);
Student b("Sara", 92);
a.score = 85;`,python:`class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score
a = Student("Ali", 80)
b = Student("Sara", 92)
a.score = 85`,javascript:`class Student {
  constructor(name, score) {
    this.name = name;
    this.score = score;
  }
}
const a = new Student("Ali", 80);
const b = new Student("Sara", 92);
a.score = 85;`},
encapsulation:{cpp:`class Account {
    int balance = 100;
public:
    void deposit(int amount) {
        if (amount > 0) balance += amount;
    }
    int getBalance() const { return balance; }
};`,python:`class Account:
    def __init__(self):
        self.__balance = 100
    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount
    def get_balance(self):
        return self.__balance`,javascript:`class Account {
  #balance = 100;
  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }
  getBalance() { return this.#balance; }
}`},
inheritance:{cpp:`class Animal {
public:
    void eat() { cout << "Eating"; }
};
class Dog : public Animal {
public:
    void bark() { cout << "Barking"; }
};
Dog d;
d.eat();
d.bark();`,python:`class Animal:
    def eat(self): print("Eating")
class Dog(Animal):
    def bark(self): print("Barking")
d = Dog()
d.eat()
d.bark()`,javascript:`class Animal {
  eat() { console.log("Eating"); }
}
class Dog extends Animal {
  bark() { console.log("Barking"); }
}
const d = new Dog();
d.eat();
d.bark();`},
polymorphism:{cpp:`struct Shape {
    virtual void draw() = 0;
    virtual ~Shape() = default;
};
struct Circle : Shape {
    void draw() override { cout << "Circle"; }
};
struct Square : Shape {
    void draw() override { cout << "Square"; }
};
Circle c; Square s;
Shape* shapes[] = {&c, &s};
for (Shape* shape : shapes) shape->draw();`,python:`class Circle:
    def draw(self): print("Circle")
class Square:
    def draw(self): print("Square")
for shape in [Circle(), Square()]:
    shape.draw()`,javascript:`class Circle {
  draw() { console.log("Circle"); }
}
class Square {
  draw() { console.log("Square"); }
}
for (const shape of [new Circle(), new Square()])
  shape.draw();`},
abstraction:{cpp:`class Payment {
public:
    virtual void pay(int amount) = 0;
    virtual ~Payment() = default;
};
class Wallet : public Payment {
public:
    void pay(int amount) override {
        cout << "Paid " << amount;
    }
};
Wallet wallet;
Payment& payment = wallet;
payment.pay(500);`,python:`from abc import ABC, abstractmethod
class Payment(ABC):
    @abstractmethod
    def pay(self, amount): pass
class Wallet(Payment):
    def pay(self, amount):
        print("Paid", amount)
payment = Wallet()
payment.pay(500)`,javascript:`// JavaScript uses behavioral contracts.
class Wallet {
  pay(amount) { console.log("Paid", amount); }
}
function checkout(payment, amount) {
  payment.pay(amount);
}
checkout(new Wallet(), 500);`},
hanoi:{cpp:`void hanoi(int n, char from, char spare, char to) {
    if (n == 0) return;
    hanoi(n - 1, from, to, spare);
    cout << from << " -> " << to << "\\n";
    hanoi(n - 1, spare, from, to);
}`,python:`def hanoi(n, source, spare, target):
    if n == 0: return
    hanoi(n-1, source, target, spare)
    print(source, "->", target)
    hanoi(n-1, spare, source, target)`,javascript:`function hanoi(n, source, spare, target) {
  if (n === 0) return;
  hanoi(n-1, source, target, spare);
  console.log(source, "->", target);
  hanoi(n-1, spare, source, target);
}`},
dp:{cpp:`vector<long long> fibTable(int n) {
    vector<long long> dp(n + 1, 0);
    if (n >= 1) dp[1] = 1;
    for (int i = 2; i <= n; i++)
        dp[i] = dp[i - 1] + dp[i - 2];
    return dp;
}`,python:`def fib_table(n):
    dp = [0] * (n + 1)
    if n >= 1: dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp`,javascript:`function fibTable(n) {
  const dp = Array(n + 1).fill(0);
  if (n >= 1) dp[1] = 1;
  for (let i = 2; i <= n; i++)
    dp[i] = dp[i - 1] + dp[i - 2];
  return dp;
}`},
sliding:{cpp:`int maxWindow(const vector<int>& a, int k) {
    int sum = 0;
    for (int i = 0; i < k; i++) sum += a[i];
    int best = sum;
    for (int i = k; i < (int)a.size(); i++) {
        sum += a[i] - a[i - k];
        best = max(best, sum);
    }
    return best;
}`,python:`def max_window(a, k):
    total = sum(a[:k])
    best = total
    for i in range(k, len(a)):
        total += a[i] - a[i-k]
        best = max(best, total)
    return best`,javascript:`function maxWindow(a, k) {
  let sum = a.slice(0, k).reduce((x,y)=>x+y,0);
  let best = sum;
  for (let i = k; i < a.length; i++) {
    sum += a[i] - a[i-k];
    best = Math.max(best, sum);
  }
  return best;
}`},
'two-pointer':{cpp:`bool pairSum(const vector<int>& a, int target) {
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        int sum = a[l] + a[r];
        if (sum == target) return true;
        if (sum < target) l++;
        else r--;
    }
    return false;
}`,python:`def pair_sum(a, target):
    l, r = 0, len(a) - 1
    while l < r:
        total = a[l] + a[r]
        if total == target: return True
        if total < target: l += 1
        else: r -= 1
    return False`,javascript:`function pairSum(a, target) {
  let l = 0, r = a.length - 1;
  while (l < r) {
    const sum = a[l] + a[r];
    if (sum === target) return true;
    if (sum < target) l++;
    else r--;
  }
  return false;
}`}
};
export const notes={
array:['Addresses & indexes','Array elements occupy indexed storage; typical fixed-width native arrays compute an element address as base + index × element size. Dynamic lists may store references instead.','Access through index 0 and the final index, then replace a cell.','Never access index n in an n-element array. Inserting in the middle often shifts later elements.'],
stack:['LIFO invariant','Only the top is directly available. The number of items is the stack size; popping an empty stack is underflow.','Undo operations, nested expression evaluation, and function calls.','Do not confuse peek (read) with pop (remove).'],
queue:['FIFO invariant','Front is the oldest unprocessed item; rear is where new arrivals are inserted. A linked queue or ring buffer avoids shifting.','Printer jobs, event processing, and BFS.','An array that shifts on every dequeue has O(n) removal, not O(1).'],
linked:['Reference structure','Each node stores a value and a reference to the next node. Inserting after a known node uses constant-time pointer changes. Finding the node may be linear.','Free-list management and chaining in hash tables.','Preserve a link to the remaining chain before overwriting next. In C++, also release removed allocations appropriately.'],
hash:['Buckets and equality','A hash maps keys to an index. Different keys may collide; chaining stores them in one bucket and compares actual keys during lookup.','Dictionaries, sets and caches.','Expected O(1) lookup assumes a reasonable hash distribution and load factor; worst case can be O(n).'],
bst:['Ordering invariant','Every key in the left subtree is less than the node key; every key in the right subtree is greater. Inorder is left, root, right.','Ordered maps, range queries and search.','Sorted insertion can create a chain, making tree height O(n). Balancing is needed for guaranteed logarithmic height.'],
heap:['Heap invariant','A complete binary tree fills levels left to right. In a min heap a parent is no greater than either child; array parent index is floor((i−1)/2).','Priority scheduling, Dijkstra with a heap, and heap sort.','The heap is partially ordered, not a fully sorted array.'],
circular:['Wraparound','Track front, next insertion position, and count. Advance an index modulo capacity, so the buffer reuses slots.','Streaming audio buffers, producer/consumer queues.','Front equals rear in both empty and full states unless you track count or reserve one slot.'],
priority:['Priority beats arrival','This example scans for the smallest numeric priority; an efficient implementation uses a heap. Stable tie handling requires preserving insertion order.','Schedulers and shortest-path algorithms.','Do not claim the scan implementation has logarithmic removal.'],
matrix:['Coordinate semantics','A cell is identified by row and column. Languages differ in physical row-major or column-major layout.','Images, grids and adjacency matrices.','Keep row and column bounds separate, especially for rectangular matrices.'],
bubble:['Adjacent ordering','After each full pass, the largest unsorted value reaches its final position. The remaining prefix is still unsorted.','Small datasets or teaching local swaps; insertion sort often performs better.','Quadratic comparisons in this version even for already sorted input; a swapped flag enables early termination.'],
selection:['Minimum-selection invariant','At iteration i, indices before i are final. Scan the remainder, record the minimum, and place it at i.','When writes are expensive relative to comparisons.','Selection sort is generally not stable; swapping can reorder equal values.'],
insertion:['Sorted-prefix invariant','Each iteration inserts the next value into the already sorted prefix. Strict greater-than comparisons preserve equal-key order.','Nearly sorted data and small arrays.','Worst case is quadratic; best case is linear on sorted input.'],
merge:['Divide, then conquer','Recursive splits stop at length 1. Merge reads the smallest head of each sorted half, writes a temporary buffer, and copies it back.','Stable sorting, external sorting and large datasets.','The merge buffer uses O(n) auxiliary storage. Choosing the left element on ties preserves stability.'],
quick:['Partition invariant','For this Lomuto partition, positions before i are ≤ pivot while examined positions from i onward are > pivot. Place the pivot after the scan.','Fast in-memory sorting with well-chosen pivots.','A fixed last-element pivot can give O(n²) time and O(n) recursion depth on adversarial orders.'],
linear:['Exhaustive scan','Each comparison rules out one position. The first matching index is returned; a miss scans all elements.','Unsorted records or small collections.','Stopping too early can miss later matches.'],
binary:['Search interval','The target, if present, remains between low and high inclusive. Midpoint comparison discards one half.','Sorted arrays and monotonic predicates.','Sort first only if the task permits it. Sorting cost is not included in O(log n) search time.'],
bfs:['Level-order exploration','A FIFO worklist processes nodes by increasing edge distance. Mark visited when enqueuing in an efficient implementation to avoid duplicate entries.','Unweighted shortest paths, social-network degrees and word ladders.','A graph can contain cycles; never omit the visited set.'],
dfs:['Depth-first exploration','Use a LIFO stack or recursion to explore a path deeply, then return and try remaining neighbors.','Cycle detection, topological sorting and connected components.','DFS does not guarantee a shortest path. Deep recursion may overflow the call stack.'],
dijkstra:['Relaxation invariant','A candidate distance through u is d[u] + weight(u,v). Replace d[v] only if it improves the current value. The scan-based minimum selection is O(V²).','Navigation on non-negative weighted graphs, network routing.','Negative edges invalidate Dijkstra’s settled-distance invariant; use an appropriate alternative.'],
'word-ladder':['Graph construction','Vertices are dictionary words. Check equal-length words for exactly one differing character. Parent links reconstruct the shortest route.','Word games, search over discrete states.','Do not mark a word only when dequeued: duplicate paths can bloat the queue.'],
hanoi:['Recursive invariant','The n-disk problem contains two n−1-disk problems and a single largest-disk move. Count recurrence T(n)=2T(n−1)+1.','Learning recursion and proofs by induction.','Never move a larger disk onto a smaller disk. Exponential growth makes large n impractical.'],
postfix:['Operator precedence','A stack holds operators until their operands are emitted. Equal-precedence binary operators here are left associative; parentheses create a boundary.','Expression parsers, stack calculators and compiler front ends.','This demo supports only single-character operands and binary +, −, *, /.'],
sliding:['Reuse previous work','A length-k window moves one element at a time. Each shift changes two values. Track the best complete window, not intermediate sums.','Rolling averages, contiguous-window analytics.','Validate k within 1…n; initialize best with a real window so negative-only arrays work.'],
'two-pointer':['Monotonic decisions','With sorted data, a small sum cannot be improved by decreasing the right pointer, so advance left. A large sum implies moving right inward.','Pair-sum checks and merging sorted streams.','The proof depends on sorted order; do not reuse the method blindly on unsorted arrays.'],
trie:['Shared prefixes','Each traversal follows a letter edge. Nodes for shared prefixes are reused, and terminal flags distinguish words from partial prefixes.','Autocomplete, dictionary lookup, prefix search.','A word may end at an internal node: terminal status is independent of child count.'],
variables:['Assignment semantics','An expression is evaluated first, and the result is assigned. A new assignment can overwrite an old value.','Modeling counters, scores and configuration.','Assignment and equality comparisons are not the same operation.'],
condition:['Branch control','A Boolean test selects a branch. Nested tests can produce a decision tree; exact truthiness rules depend on the language.','Validation, permissions and business rules.','Boundary conditions such as score = 50 deserve explicit testing.'],
loop:['Loop invariant','The running sum after iteration i equals 1 + … + i. Initialization, condition, body and update define a repeatable control flow.','Batch processing, aggregation, traversal.','Off-by-one errors and missing updates cause incorrect counts or infinite loops.'],
recursion:['Call frames','Each recursive invocation has its own parameter and return point. A base case stops descent, and multiplication happens during unwinding.','Tree traversal, divide-and-conquer and backtracking.','A mathematically correct recursive function can still overflow the stack or integer representation.'],
functions:['Call boundaries','Parameters receive arguments. A return value transfers a result to the caller. Passing by value vs reference varies by type and language.','Reusable computations and modular program design.','Do not confuse printing a result with returning it.'],
scope:['Bindings and lifetime','A local variable shadows an outer variable of the same name. A lexical scope determines which binding is accessible.','Avoiding accidental interference between functions.','Scope and lifetime are related but not identical; closures may retain bindings after a call.'],
types:['Type contracts','A type determines valid operations and value representation. Static and dynamic typing differ in when checks occur.','Input parsing, API contracts and data modeling.','Converting text can fail; implicit coercion rules differ across languages.'],
operators:['Expression grouping','Operator precedence determines parsing; associativity resolves operators at the same precedence. Evaluation order is a separate concept.','Arithmetic, expression evaluation and compiler syntax trees.','Use parentheses when grouping is important; do not assume operand evaluation order.'],
bitwise:['Bit representation','XOR is a per-position operation on equal-width binary representations. Apply the truth table independently to each bit.','Masks, parity, checksums and low-level programming.','XOR is not exponentiation. Signed integer and fixed-width rules vary by language.'],
class:['Blueprint vs instance','The class specifies structure and behavior. Each ordinary object has instance fields; static/class fields may be shared.','Modeling students, products and application entities.','A variable referencing an object is not the object itself; avoid accidentally sharing mutable state.'],
encapsulation:['Preserve invariants','Keep sensitive object state behind methods that validate updates. Encapsulation is more than just writing getters and setters.','Accounts, inventory and validated configurations.','Language mechanisms differ: C++ private is enforced by compiler; Python name mangling is not strict privacy.'],
inheritance:['Subtype relationships','Derived classes reuse base members and may specialize behavior. Substitution should preserve the base contract.','Specialized types that genuinely share a stable base contract.','Do not use inheritance merely to reuse code where composition fits better.'],
polymorphism:['Dispatch','A common contract permits multiple concrete implementations. Runtime method selection depends on the actual receiver object in an overriding example.','Rendering, payment providers and strategy selection.','Overloading and overriding are different concepts; C++ runtime dispatch requires virtual functions.'],
abstraction:['Contract before details','An interface tells callers what an operation does without requiring them to know how every implementation works.','Storage adapters, payment providers and service interfaces.','A small, clear interface is useful; hiding every internal detail is not the same as a coherent abstraction.'],
composition:['Has-a relationship','A composite object delegates part of its behavior to a component it owns or references. Components can often be replaced independently.','Engines in cars, repositories in services and UI controls.','Check ownership and lifecycle; not every referenced object is necessarily owned by the composite.'],
constructor:['Initialization','A constructor initializes state when an instance is created. It can enforce required invariants before the object is used.','Required configuration and valid domain objects.','Construction syntax and initialization order differ by language.'],
overload:['Signature resolution','The compiler selects among overloads using argument signatures in languages like C++ and Java. Dynamic languages may emulate it using argument inspection.','Convenient APIs for related operations.','Changing only the return type generally cannot distinguish overloads in C++ or Java.'],
pointers:['Aliasing','Two variables can refer to the same mutable object. Mutation changes object state; rebinding changes only a reference.','Shared models, graph nodes and parameter passing.','Dangling references and unintentional aliasing can introduce bugs; memory safety rules vary by language.'],
exceptions:['Non-local control flow','An exception skips the remaining statements in the protected block and looks for a compatible handler. Cleanup semantics differ by language.','Resource cleanup and handling exceptional failures.','Catch meaningful exception types; avoid silently swallowing failures.'],
dp:['Overlapping subproblems','Dynamic programming records solutions to repeated subproblems. Bottom-up computation fills dependencies before their consumers.','Knapsack, edit distance and path counting.','Define the state, recurrence, base cases and evaluation order before optimizing storage.'],
async:['Suspension and continuation','Asynchronous code can yield while waiting, then resume when a result is available. An event loop may coordinate callbacks/promises.','Network requests, UI responsiveness and concurrent I/O.','Async is not necessarily parallel execution; CPU-bound tasks can still block an event loop.'],
complexity:['Asymptotic growth','Compare growth for large n, ignoring constant factors. Big O is an upper bound; use tight Θ bounds when justified.','Choosing algorithms for growing datasets.','O(1) is not always faster for small inputs; hardware and constants affect practical runtime.'],
memory:['Storage and lifetime','Activation records track calls; dynamic allocations may have lifetimes governed by ownership, reachability or explicit release.','Understanding references, allocation and function lifetime.','Not all local variables physically live on the stack, and not all languages expose manual allocation.']
};

import { extraNotes } from './extended.js';
Object.assign(notes, extraNotes);
