const questionBank = [
    // ─────────────────────────────────────────────
    // DIFFICULTY 1 — Beginner
    // ─────────────────────────────────────────────
    {
        question: "What is the capital of France?",
        options: { A: "Berlin", B: "Madrid", C: "Paris", D: "Rome" },
        correctAnswer: "C",
        difficulty: 1,
        explanation: "Paris is the capital and largest city of France.",
    },
    {
        question: "What does HTTP stand for?",
        options: {
            A: "HyperText Transfer Protocol",
            B: "HyperText Transmission Process",
            C: "High Transfer Text Protocol",
            D: "HyperText Type Protocol",
        },
        correctAnswer: "A",
        difficulty: 1,
        explanation:
            "HTTP stands for HyperText Transfer Protocol, the foundation of data communication on the web.",
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: { A: "var", B: "let", C: "static", D: "const" },
        correctAnswer: "D",
        difficulty: 1,
        explanation:
            "'const' declares a block-scoped variable that cannot be reassigned after initialization.",
    },
    {
        question: "What does SQL stand for?",
        options: {
            A: "Structured Query Language",
            B: "Simple Query Logic",
            C: "Sequential Query Layer",
            D: "Structured Queue Logic",
        },
        correctAnswer: "A",
        difficulty: 1,
        explanation:
            "SQL stands for Structured Query Language, used to manage relational databases.",
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: { A: "#", B: "//", C: "/*", D: "--" },
        correctAnswer: "B",
        difficulty: 1,
        explanation:
            "In JavaScript, '//' starts a single-line comment. Multi-line comments use /* ... */.",
    },
    {
        question: "What does CSS stand for?",
        options: {
            A: "Computer Style Sheets",
            B: "Cascading Style Sheets",
            C: "Creative Style Syntax",
            D: "Cascading Syntax Sheets",
        },
        correctAnswer: "B",
        difficulty: 1,
        explanation:
            "CSS stands for Cascading Style Sheets, used to style HTML elements on a web page.",
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: { A: "<link>", B: "<a>", C: "<href>", D: "<url>" },
        correctAnswer: "B",
        difficulty: 1,
        explanation:
            "The <a> (anchor) tag defines a hyperlink. The 'href' attribute specifies the destination URL.",
    },
    {
        question: "What is the correct file extension for a Python source file?",
        options: { A: ".pt", B: ".pyt", C: ".py", D: ".pyn" },
        correctAnswer: "C",
        difficulty: 1,
        explanation:
            "Python source files use the '.py' extension, e.g., main.py or app.py.",
    },
    {
        question: "Which of the following is a primitive data type in JavaScript?",
        options: { A: "Array", B: "Object", C: "Function", D: "String" },
        correctAnswer: "D",
        difficulty: 1,
        explanation:
            "String is a primitive data type in JavaScript. Arrays, Objects, and Functions are non-primitive (reference) types.",
    },
    {
        question: "What does RAM stand for?",
        options: {
            A: "Read Access Memory",
            B: "Random Access Memory",
            C: "Rapid Application Memory",
            D: "Runtime Allocated Memory",
        },
        correctAnswer: "B",
        difficulty: 1,
        explanation:
            "RAM stands for Random Access Memory — the short-term memory a computer uses to run programs.",
    },

    // ─────────────────────────────────────────────
    // DIFFICULTY 2 — Intermediate
    // ─────────────────────────────────────────────
    {
        question: "Which data structure follows the LIFO principle?",
        options: { A: "Queue", B: "Stack", C: "Array", D: "Linked List" },
        correctAnswer: "B",
        difficulty: 2,
        explanation:
            "A Stack follows Last In, First Out (LIFO) — the last element added is the first to be removed.",
    },
    {
        question: "What is the time complexity of binary search?",
        options: { A: "O(n)", B: "O(n²)", C: "O(log n)", D: "O(1)" },
        correctAnswer: "C",
        difficulty: 2,
        explanation:
            "Binary search halves the search space at each step, resulting in O(log n) time complexity.",
    },
    {
        question:
            "In REST APIs, which HTTP method is used to update a resource?",
        options: { A: "GET", B: "POST", C: "DELETE", D: "PUT" },
        correctAnswer: "D",
        difficulty: 2,
        explanation:
            "PUT is used to update an existing resource, while POST is typically used to create a new one.",
    },
    {
        question: "What is the output of typeof null in JavaScript?",
        options: { A: "null", B: "undefined", C: "object", D: "boolean" },
        correctAnswer: "C",
        difficulty: 2,
        explanation:
            "typeof null returns 'object' — this is a well-known JavaScript bug that has been kept for legacy reasons.",
    },
    {
        question: "Which of the following is NOT a NoSQL database?",
        options: { A: "MongoDB", B: "Redis", C: "Cassandra", D: "PostgreSQL" },
        correctAnswer: "D",
        difficulty: 2,
        explanation:
            "PostgreSQL is a relational (SQL) database. MongoDB, Redis, and Cassandra are all NoSQL databases.",
    },
    {
        question: "What is a closure in JavaScript?",
        options: {
            A: "A function with no return value",
            B: "A function that retains access to its outer scope even after the outer function has returned",
            C: "A method that closes the browser window",
            D: "A built-in array method",
        },
        correctAnswer: "B",
        difficulty: 2,
        explanation:
            "A closure is a function that captures variables from its surrounding lexical scope, even after that scope has exited.",
    },
    {
        question: "Which HTTP status code indicates a resource was not found?",
        options: { A: "200", B: "401", C: "500", D: "404" },
        correctAnswer: "D",
        difficulty: 2,
        explanation:
            "HTTP 404 means 'Not Found' — the server could not locate the requested resource.",
    },
    {
        question: "What is the purpose of the 'git stash' command?",
        options: {
            A: "Permanently deletes uncommitted changes",
            B: "Temporarily shelves changes so you can work on something else",
            C: "Pushes changes directly to the remote branch",
            D: "Creates a new branch from the current commit",
        },
        correctAnswer: "B",
        difficulty: 2,
        explanation:
            "'git stash' saves your uncommitted changes on a stack so you can switch context and reapply them later.",
    },
    {
        question:
            "In object-oriented programming, what is the concept of hiding internal state called?",
        options: {
            A: "Polymorphism",
            B: "Inheritance",
            C: "Encapsulation",
            D: "Abstraction",
        },
        correctAnswer: "C",
        difficulty: 2,
        explanation:
            "Encapsulation bundles data and methods together while restricting direct access to an object's internal state.",
    },
    {
        question: "Which array method returns a new array with filtered elements in JavaScript?",
        options: { A: "map()", B: "reduce()", C: "find()", D: "filter()" },
        correctAnswer: "D",
        difficulty: 2,
        explanation:
            "filter() creates a new array containing only elements for which the callback returns true.",
    },

    // ─────────────────────────────────────────────
    // DIFFICULTY 3 — Advanced
    // ─────────────────────────────────────────────
    {
        question:
            "Which sorting algorithm has the best average-case time complexity?",
        options: {
            A: "Bubble Sort",
            B: "Insertion Sort",
            C: "Merge Sort",
            D: "Selection Sort",
        },
        correctAnswer: "C",
        difficulty: 3,
        explanation:
            "Merge Sort has an average and worst-case time complexity of O(n log n), better than O(n²) sorts.",
    },
    {
        question:
            "What is the difference between a process and a thread?",
        options: {
            A: "A thread has its own memory space; a process shares memory",
            B: "A process is a running instance of a program; a thread is a smaller unit of execution within a process",
            C: "Threads are managed by hardware; processes are managed by software",
            D: "There is no meaningful difference in modern operating systems",
        },
        correctAnswer: "B",
        difficulty: 3,
        explanation:
            "A process is an independent program in execution with its own memory. Threads are lightweight units within a process that share memory and resources.",
    },
    {
        question:
            "Which design pattern ensures a class has only one instance and provides a global access point to it?",
        options: { A: "Factory", B: "Observer", C: "Singleton", D: "Decorator" },
        correctAnswer: "C",
        difficulty: 3,
        explanation:
            "The Singleton pattern restricts instantiation of a class to a single object, useful for shared resources like config managers or connection pools.",
    },
    {
        question:
            "In the CAP theorem, what does the 'P' stand for?",
        options: { A: "Performance", B: "Partition Tolerance", C: "Persistence", D: "Prioritization" },
        correctAnswer: "B",
        difficulty: 3,
        explanation:
            "CAP stands for Consistency, Availability, and Partition Tolerance. It states a distributed system can only guarantee two of these three properties at once.",
    },
    {
        question:
            "What is the output of the following JavaScript expression: 0.1 + 0.2 === 0.3?",
        options: { A: "true", B: "false", C: "NaN", D: "undefined" },
        correctAnswer: "B",
        difficulty: 3,
        explanation:
            "Due to IEEE 754 floating-point representation, 0.1 + 0.2 evaluates to 0.30000000000000004, not 0.3, so the strict equality check returns false.",
    },
    {
        question:
            "What is tail call optimization (TCO)?",
        options: {
            A: "A compiler technique that reduces loop overhead by unrolling iterations",
            B: "An optimization where the compiler reuses the current stack frame for a tail-recursive call",
            C: "A garbage collection strategy for freeing tail-end memory blocks",
            D: "A method of inlining the last function in a call chain",
        },
        correctAnswer: "B",
        difficulty: 3,
        explanation:
            "TCO allows recursive functions that call themselves as the very last operation to reuse the current stack frame, preventing stack overflow and improving performance.",
    },
    {
        question:
            "Which consistency model guarantees that all reads reflect the most recent write, regardless of which node is queried?",
        options: {
            A: "Eventual Consistency",
            B: "Causal Consistency",
            C: "Strong (Linearizable) Consistency",
            D: "Monotonic Read Consistency",
        },
        correctAnswer: "C",
        difficulty: 3,
        explanation:
            "Linearizable (strong) consistency ensures every read returns the latest committed write, making the distributed system behave like a single-node system.",
    },
    {
        question:
            "What is the purpose of a database index, and what is its main trade-off?",
        options: {
            A: "Speeds up writes; slows down reads",
            B: "Compresses data; increases CPU usage",
            C: "Speeds up reads; slows down writes and increases storage",
            D: "Enforces constraints; reduces query flexibility",
        },
        correctAnswer: "C",
        difficulty: 3,
        explanation:
            "An index is a data structure (e.g., B-tree) that accelerates query lookups. The trade-off is that every write must also update the index, and the index itself consumes additional disk space.",
    },
    {
        question:
            "In JavaScript's event loop, what is the difference between the microtask queue and the macrotask queue?",
        options: {
            A: "Microtasks run after every macrotask; macrotasks run once per loop tick",
            B: "Microtasks are processed after each task, draining completely before the next macrotask runs",
            C: "Macrotasks always take priority over microtasks",
            D: "They are two names for the same queue",
        },
        correctAnswer: "B",
        difficulty: 3,
        explanation:
            "After each macrotask (e.g., setTimeout callback), the event loop drains the entire microtask queue (Promises, queueMicrotask) before picking up the next macrotask.",
    },
    {
        question:
            "What does the SOLID principle 'D' (Dependency Inversion) state?",
        options: {
            A: "High-level modules should depend on low-level modules directly",
            B: "Classes should depend on concrete implementations, not abstractions",
            C: "High-level modules should not depend on low-level modules; both should depend on abstractions",
            D: "Dependencies should be injected only through constructors",
        },
        correctAnswer: "C",
        difficulty: 3,
        explanation:
            "Dependency Inversion states that high-level and low-level modules should both depend on abstractions (interfaces/contracts), decoupling them and making the system easier to extend and test.",
    },
];

module.exports = questionBank;