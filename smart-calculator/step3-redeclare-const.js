// Step 3 (Experiment) — Redeclaring `const` in the same scope
// Expected: SyntaxError. The file never runs, because the error is caught while parsing.

const multiply = function (a, b) { return a * b; };

const result3 = multiply(10, 20);
const result3 = 999;

console.log(result3);
