// Step 3 — Experimenting with var, let and const

const add = function (a, b) { return a + b; };
const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

// Task 1: Print all three
console.log("result1 (var):", result1);
console.log("result2 (let):", result2);
console.log("result3 (const):", result3);

// Task 2: Redeclare in the same scope
var result1 = 999; // ✅ allowed for var
console.log("Redeclared var result1:", result1);
// let result2 = 999;   ❌ SyntaxError -> see step3-redeclare-let.js
// const result3 = 999; ❌ SyntaxError -> see step3-redeclare-const.js

// Task 3: Reassign
result1 = 50; // ✅ allowed
console.log("Reassigned var result1:", result1);

result2 = 60; // ✅ allowed
console.log("Reassigned let result2:", result2);

try {
  result3 = 70; // ❌ TypeError
} catch (err) {
  console.log("Reassign const result3 ->", err.name + ":", err.message);
}
