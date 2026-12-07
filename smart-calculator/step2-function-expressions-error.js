// Step 2 (Experiment) — Calling Function Expressions BEFORE initialization
// Expected: ReferenceError, because `const add` is in the Temporal Dead Zone.
// Execution stops at the FIRST error, so each call is wrapped in try/catch
// to record the error for all four functions.

try { console.log("Addition:", add(20, 10)); }
catch (err) { console.log("add      ->", err.name + ":", err.message); }

try { console.log("Subtraction:", subtract(20, 10)); }
catch (err) { console.log("subtract ->", err.name + ":", err.message); }

try { console.log("Multiplication:", multiply(20, 10)); }
catch (err) { console.log("multiply ->", err.name + ":", err.message); }

try { console.log("Division:", divide(20, 10)); }
catch (err) { console.log("divide   ->", err.name + ":", err.message); }

const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  return a / b;
};
