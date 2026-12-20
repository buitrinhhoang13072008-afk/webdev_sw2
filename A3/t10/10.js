'use strict';

const form = document.getElementById('source');
const firstNameInput = form.querySelector('input[name="firstname"]');
const lastNameInput = form.querySelector('input[name="lastname"]');
const target = document.getElementById('target');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  target.textContent = `Your name is ${firstName} ${lastName}`;
});
