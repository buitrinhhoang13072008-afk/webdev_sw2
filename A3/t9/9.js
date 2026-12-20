'use strict';

const calculationInput = document.getElementById('calculation');
const startButton = document.getElementById('start');
const resultEl = document.getElementById('result');

const operations = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
};

startButton.addEventListener('click', () => {
  const expr = calculationInput.value.trim();
  const match = expr.match(
    /^([+-]?\d+(?:\.\d+)?)\s*([+\-*/])\s*([+-]?\d+(?:\.\d+)?)$/
  );

  if (!match) {
    resultEl.textContent = 'Invalid calculation';
    return;
  }

  const num1 = Number(match[1]);
  const operator = match[2];
  const num2 = Number(match[3]);

  if (operator === '/' && num2 === 0) {
    resultEl.textContent = 'Cannot divide by zero';
    return;
  }

  resultEl.textContent = operations[operator](num1, num2);
});
