// Step 1: Get input elements using DOM
const n1Input = document.getElementById('n1');
const n2Input = document.getElementById('n2');
const resultField = document.getElementById('result');

// Step 2: Get buttons using DOM
const btnAdd      = document.getElementById('btnAdd');
const btnSubtract = document.getElementById('btnSubtract');
const btnMultiply = document.getElementById('btnMultiply');
const btnDivide   = document.getElementById('btnDivide');
const btnClear    = document.getElementById('btnClear');

// Helper: parse both inputs
function getValues() {
  return [parseFloat(n1Input.value), parseFloat(n2Input.value)];
}

// Helper: display result
function setResult(val) {
  resultField.classList.remove('error');
  resultField.value = val;
}

// Helper: display error
function setError(msg) {
  resultField.classList.add('error');
  resultField.value = msg;
}

// Step 3: Add button logic
btnAdd.addEventListener('click', function () {
  const [a, b] = getValues();
  setResult(a + b);
});

// Step 4: Subtract button logic
btnSubtract.addEventListener('click', function () {
  const [a, b] = getValues();
  setResult(a - b);
});

// Step 5: Multiply button logic
btnMultiply.addEventListener('click', function () {
  const [a, b] = getValues();
  setResult(a * b);
});

// Step 6: Divide button logic
btnDivide.addEventListener('click', function () {
  const [a, b] = getValues();
  if (b === 0) return setError('Cannot divide by zero');
  setResult(a / b);
});

// Step 7: Clear button logic
btnClear.addEventListener('click', function () {
  n1Input.value = '';
  n2Input.value = '';
  resultField.value = '';
  resultField.classList.remove('error');
});
