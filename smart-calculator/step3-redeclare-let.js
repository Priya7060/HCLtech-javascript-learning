// Step 3 (Experiment) — Redeclaring `let` in the same scope
// Expected: SyntaxError. The file never runs, because the error is caught while parsing.

const subtract = function (a, b) { return a - b; };

let result2 = subtract(20, 10);
let result2 = 999;

console.log(result2);
