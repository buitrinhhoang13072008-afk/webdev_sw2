'use strict';

const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operationSelect = document.getElementById('operation');
const startButton = document.getElementById('start');
const resultEl = document.getElementById('result');

const operations = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
  multi: (a, b) => a * b,
  div: (a, b) => a / b,
};

startButton.addEventListener('click', () => {
  const raw1 = num1Input.value.trim();
  const raw2 = num2Input.value.trim();
  const num1 = Number(raw1);
  const num2 = Number(raw2);

  if (raw1 === '' || raw2 === '' || Number.isNaN(num1) || Number.isNaN(num2)) {
    resultEl.textContent = 'Please enter valid numbers';
    return;
  }

  const op = operationSelect.value;
  if (op === 'div' && num2 === 0) {
    resultEl.textContent = 'Cannot divide by zero';
    return;
  }

  const calculate = operations[op];
  resultEl.textContent = calculate ? calculate(num1, num2) : 'Invalid operation';
});
