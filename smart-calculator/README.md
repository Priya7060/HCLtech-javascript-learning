# Smart Calculator — Functions, Expressions & Hoisting

JavaScript practical challenge covering Function Declarations, Function Expressions, `var` / `let` / `const`, hoisting and the Temporal Dead Zone (TDZ).

## How to run

Requires Node.js. Run each file on its own:

```bash
node step1-function-declarations.js
node step2-function-expressions-error.js
node step2-function-expressions-fixed.js
node step3-var-let-const.js
node step3-redeclare-let.js
node step3-redeclare-const.js
node step4-expA-var.js
node step4-expB-let.js
node step4-expC-const.js
node step5-smart-calculator.js
```

## Files

| File | Purpose |
|---|---|
| `step1-function-declarations.js` | Functions called before their declarations |
| `step2-function-expressions-error.js` | Function expressions called before initialization (errors) |
| `step2-function-expressions-fixed.js` | Same expressions, with the calls moved below them |
| `step3-var-let-const.js` | Printing, redeclaring and reassigning `var` / `let` / `const` |
| `step3-redeclare-let.js` | Redeclaring `let` (SyntaxError) |
| `step3-redeclare-const.js` | Redeclaring `const` (SyntaxError) |
| `step4-expA-var.js` / `expB-let.js` / `expC-const.js` | Hoisting and TDZ experiments |
| `step5-smart-calculator.js` | Final calculator |

---

## Step 1 — Function Declarations

**Prediction:** All four calls work even though they come before the declarations.

**Observed output:**
```
Addition: 30
Subtraction: 10
Multiplication: 200
Division: 2
```

**Explanation:**
Before running any code, the JavaScript engine does a creation phase. It scans the scope and sets up memory for every declaration. That is hoisting. Function declarations are **fully hoisted**: both the name and the entire function body are stored in memory during that phase. So when execution reaches `add(20, 10)` on line 1, `add` already exists as a complete function, and the call works.

---

## Step 2 — Function Expressions

**Prediction:** Calling before initialization throws a `ReferenceError`.

**Observed output (calls before initialization):**
```
add      -> ReferenceError: Cannot access 'add' before initialization
subtract -> ReferenceError: Cannot access 'subtract' before initialization
multiply -> ReferenceError: Cannot access 'multiply' before initialization
divide   -> ReferenceError: Cannot access 'divide' before initialization
```
> Note: without `try/catch`, the program stops at the first error (`add`), and the other three lines never run. The `try/catch` is there only to record all four errors in one run.

**Observed output (calls moved below):**
```
Addition: 30
Subtraction: 10
Multiplication: 200
Division: 2
```

**Explanation:**
In `const add = function (a, b) { ... }`, the function is just a **value** assigned to the variable `add`. Only the variable declaration is hoisted, not the function. Because `add` is declared with `const`, it is hoisted but left **uninitialized**: it sits in the Temporal Dead Zone from the start of the scope until the line `const add = ...` runs. Any access to it during that time throws `ReferenceError: Cannot access 'add' before initialization`.

The difference from Step 1: a function declaration hoists the whole function, while a function expression hoists only the variable (and with `const`, the variable isn't usable until its line runs).

---

## Step 3 — `var`, `let` and `const`

**Observed output (`step3-var-let-const.js`):**
```
result1 (var): 30
result2 (let): 10
result3 (const): 200
Redeclared var result1: 999
Reassigned var result1: 50
Reassigned let result2: 60
Reassign const result3 -> TypeError: Assignment to constant variable.
```

**Observed output (redeclaration experiments):**
```
step3-redeclare-let.js   -> SyntaxError: Identifier 'result2' has already been declared
step3-redeclare-const.js -> SyntaxError: Identifier 'result3' has already been declared
```
> The redeclaration errors are **SyntaxErrors**, caught while the file is being parsed, so not a single line of those files runs. That is why they had to be tested in separate files.

### What was allowed

| Operation | `var` | `let` | `const` |
|---|---|---|---|
| Redeclare in same scope | ✅ Allowed | ❌ SyntaxError | ❌ SyntaxError |
| Reassign | ✅ Allowed | ✅ Allowed | ❌ TypeError |

### Comparison table

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Can be redeclared in same scope | Yes | No | No |
| Can be reassigned | Yes | Yes | No |
| Accessible before initialization | Yes (gives `undefined`) | No (ReferenceError, TDZ) | No (ReferenceError, TDZ) |
| Hoisted | Yes, initialized to `undefined` | Yes, but uninitialized (TDZ) | Yes, but uninitialized (TDZ) |
| Scope | Function | Block | Block |

---

## Step 4 — Variable Hoisting & TDZ

| Experiment | Prediction | Observed |
|---|---|---|
| A — `var x` | `undefined` | `undefined` |
| B — `let y` | ReferenceError | `ReferenceError: Cannot access 'y' before initialization` |
| C — `const z` | ReferenceError | `ReferenceError: Cannot access 'z' before initialization` |

**Which prints `undefined`:** Experiment A (`var`).
**Which throw `ReferenceError`:** Experiments B (`let`) and C (`const`).

**Role of the TDZ:**
The Temporal Dead Zone is the period between the start of a scope and the line where a `let` / `const` variable is declared. The variable exists in memory (it is hoisted), but it is marked uninitialized, and any read or write during that period throws a `ReferenceError`. The TDZ is there to catch bugs: using a variable before you've given it a value is almost always a mistake, so JavaScript fails loudly instead of quietly handing you `undefined`.

**Why `var` differs from `let` / `const`:**
During the creation phase, `var` variables are hoisted **and initialized to `undefined`** immediately. So `console.log(x)` finds a real variable whose value is `undefined`. `let` and `const` are hoisted **without initialization**, so the engine refuses access until the declaration line runs.

---

## Step 5 — Final Smart Calculator

**Requirements checklist:**

| # | Requirement | How it's met |
|---|---|---|
| 1 | One Function Declaration for addition | `function add(a, b)` |
| 2 | Function Expressions with `const` for the rest | `const subtract`, `const multiply`, `const divide` |
| 3 | Input numbers with `let` | `let firstNumber`, `let secondNumber` |
| 4 | Calculator name with `const` | `const calculatorName` |
| 5 | At least one result with `var` | `var additionResult` |
| 6 | Addition called before its declaration | `add(...)` is called above `function add` |
| 7 | Expressions called only after initialization | All three are called below their definitions |
| 8 | Clear labels | Every `console.log` has a label |
| 9 | Division by zero handled | `divide` returns an error message when `b === 0` |

**Observed output:**
```
Calculator: Smart Calculator
First Number: 20
Second Number: 10
Addition: 30
Subtraction: 10
Multiplication: 200
Division: 2

--- Division by zero test ---
Division (20 / 0): Error: Cannot divide by zero
```

---

## Step 6 — Concept Check

**1. What is the difference between a Function Declaration and a Function Expression?**
A function declaration is a standalone statement that starts with the `function` keyword and has a name: `function add(a, b) {}`. A function expression creates a function as a value and assigns it to a variable: `const add = function (a, b) {}`. The main practical difference is hoisting. A declaration can be called anywhere in its scope; an expression can be called only after the line that assigns it.

**2. Why can a Function Declaration be called before its definition?**
Because during the creation phase the engine hoists function declarations completely: the name and the full function body are stored in memory before any line runs. By the time the call runs, the function already exists.

**3. Are Function Expressions hoisted? Explain precisely.**
The function itself is not hoisted; only the variable that holds it is, and how that variable behaves depends on the keyword:
- `var add = function () {}` → `add` is hoisted as `undefined`. Calling `add()` early gives **TypeError: add is not a function** (you're calling `undefined`).
- `let` / `const add = function () {}` → `add` is hoisted but stays in the TDZ. Calling `add()` early gives **ReferenceError: Cannot access 'add' before initialization**.

Either way, the function body only exists once the assignment line runs.

**4. How does hoisting differ for `var`, `let` and `const`?**
All three are hoisted to the top of their scope. `var` is hoisted to the top of its function and initialized with `undefined` right away. `let` and `const` are hoisted to the top of their block but left uninitialized, so they are in the TDZ until their declaration line runs. `const` must also be given a value at the moment it's declared and can't be reassigned afterwards.

**5. What is the Temporal Dead Zone?**
It is the stretch of code from the start of a scope up to the line where a `let` or `const` variable is declared. In that stretch the variable exists but can't be accessed; touching it throws a `ReferenceError`. It's "temporal" because it's about when the code runs, not where it's written.

**6. Why does accessing a `var` before initialization return `undefined`, while `let` / `const` throws an error?**
Because `var` gets a default value (`undefined`) during hoisting, so there's something to read. `let` and `const` get no value during hoisting; they're flagged uninitialized. JavaScript was designed this way for `let` / `const` so that early access is reported as a bug instead of silently giving `undefined`.

**7. What is the difference between `ReferenceError` and `TypeError`?**
- **ReferenceError**: the variable can't be referenced at all, either because it was never declared (`x is not defined`) or because it's in the TDZ (`Cannot access 'x' before initialization`).
- **TypeError**: the variable exists, but you used its value in a way that type doesn't allow. Examples: calling something that isn't a function (`add is not a function`), or reassigning a `const` (`Assignment to constant variable.`).

In short: ReferenceError means "this name can't be used here"; TypeError means "this value can't be used this way".
