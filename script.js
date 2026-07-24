const form = document.querySelector('.calculator');
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const resultYears = document.getElementById('result-years');
const resultMonths = document.getElementById('result-months');
const resultDays = document.getElementById('result-days');

const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getMaxDay(month, year) {
  if (month === 2 && isLeapYear(year)) return 29;
  return DAYS_IN_MONTH[month - 1];
}

function setError(input, message) {
  const group = input.closest('.input-group');
  group.classList.add('has-error');
  group.querySelector('.error-message').textContent = message;
}

function clearError(input) {
  const group = input.closest('.input-group');
  group.classList.remove('has-error');
  group.querySelector('.error-message').textContent = '';
}

function clearAllErrors() {
  [dayInput, monthInput, yearInput].forEach(clearError);
}

function validate() {
  let valid = true;
  const today = new Date();
  const currentYear = today.getFullYear();
  const day = dayInput.value.trim();
  const month = monthInput.value.trim();
  const year = yearInput.value.trim();

  clearAllErrors();

  if (!day) {
    setError(dayInput, 'This field is required');
    valid = false;
  }
  if (!month) {
    setError(monthInput, 'This field is required');
    valid = false;
  }
  if (!year) {
    setError(yearInput, 'This field is required');
    valid = false;
  }

  if (!valid) return false;

  const dayNum = parseInt(day, 10);
  const monthNum = parseInt(month, 10);
  const yearNum = parseInt(year, 10);

  if (monthNum < 1 || monthNum > 12) {
    setError(monthInput, 'Must be a valid month');
    valid = false;
  }

  if (valid && (dayNum < 1 || dayNum > getMaxDay(monthNum, yearNum))) {
    setError(dayInput, 'Must be a valid day');
    valid = false;
  }

  const birthDate = new Date(yearNum, monthNum - 1, dayNum);
  if (
    valid &&
    (birthDate.getFullYear() !== yearNum ||
      birthDate.getMonth() !== monthNum - 1 ||
      birthDate.getDate() !== dayNum)
  ) {
    setError(dayInput, 'Must be a valid day');
    valid = false;
  }

  if (valid && birthDate > today) {
    setError(yearInput, 'Must be in the past');
    valid = false;
  }

  return valid;
}

function calculateAge(birthDate) {
  const today = new Date();
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return { years, months, days };
}

function animateNumber(element, target) {
  const duration = 600;
  const start = performance.now();

  function step(timestamp) {
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(eased * target);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function handleSubmit(e) {
  e.preventDefault();

  if (!validate()) return;

  const birthDate = new Date(
    parseInt(yearInput.value, 10),
    parseInt(monthInput.value, 10) - 1,
    parseInt(dayInput.value, 10)
  );

  const age = calculateAge(birthDate);

  animateNumber(resultYears, age.years);
  animateNumber(resultMonths, age.months);
  animateNumber(resultDays, age.days);
}

[dayInput, monthInput, yearInput].forEach((input) => {
  input.addEventListener('input', () => {
    if (input.closest('.input-group').classList.contains('has-error')) {
      clearError(input);
    }
  });
});

form.addEventListener('submit', handleSubmit);

