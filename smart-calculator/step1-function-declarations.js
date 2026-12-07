// Step 1 — Function Declarations
// Calling all four functions BEFORE their declarations (works because of hoisting)

const additionResult = add(20, 10);
const subtractionResult = subtract(20, 10);
const multiplicationResult = multiply(20, 10);
const divisionResult = divide(20, 10);

console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// Declarations come AFTER the calls
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}
