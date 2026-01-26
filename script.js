let currentInput = "0";
let previousInput = "";
let operator = null;

const display = document.getElementById("result");

function updateDisplay() {
  display.innerText = currentInput;
}
function appendNumber(number) {
  if (currentInput === "0" && number !== ".") {
    currentInput = number;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function setOperator(op) {
  operator = op;
  previousInput = currentInput;
  currentInput = "0";
}
function clearDisplay() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  updateDisplay();
}
function calculate() {
  let result;
  const a = parseFloat(previousInput);
  const b = parseFloat(currentInput);

  if (isNaN(a) || isNaN(b)) return;
  switch (operator) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      result = b === 0 ? "Error" : a / b;
      break;
    default:
      return;
  }
  currentInput = result.toString();
  operator = null;
  updateDisplay();
}
