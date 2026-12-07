// Step 5 — Final Smart Calculator

// Req 4: calculator name stored with const
const calculatorName = "Smart Calculator";

// Req 3: input numbers stored with let
let firstNumber = 20;
let secondNumber = 10;

// Req 6: addition called BEFORE its declaration (works due to hoisting)
// Req 5: at least one result stored with var
var additionResult = add(firstNumber, secondNumber);

// Req 1: one Function Declaration for addition
function add(a, b) {
  return a + b;
}

// Req 2: Function Expressions with const for the rest
const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

// Req 9: division by zero handled
const divide = function (a, b) {
  if (b === 0) {
    return "Error: Cannot divide by zero";
  }
  return a / b;
};

// Req 7: Function Expressions called only AFTER initialization
let subtractionResult = subtract(firstNumber, secondNumber);
let multiplicationResult = multiply(firstNumber, secondNumber);
let divisionResult = divide(firstNumber, secondNumber);

// Req 8: display all results with clear labels
console.log("Calculator:", calculatorName);
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// Extra test: division by zero
console.log("\n--- Division by zero test ---");
console.log("Division (20 / 0):", divide(20, 0));
