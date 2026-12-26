const bars = document.querySelector('#bars');
const status = document.querySelector('#status');
const start = document.querySelector('#start');
const shuffle = document.querySelector('#shuffle');
const pause = document.querySelector('#pause');

let numbers = [65, 28, 82, 41, 93, 36, 75, 51];
let paused = false;

function render(active = [], color = '', sorted = 0) {
  bars.replaceChildren();
  numbers.forEach((value, i) => {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = `${value}%`;
    bar.textContent = value;

    if (i >= numbers.length - sorted) {
      bar.classList.add('sorted');
    }
    if (active.includes(i)) {
      bar.classList.add(color);
    }
    bars.appendChild(bar);
  });
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function wait() {
  await sleep(850 - Number(document.querySelector('#speed').value) * 80);
  while (paused) await sleep(100);
}

shuffle.addEventListener('click', () => {
  numbers = Array.from({ length: 8 },
    () => Math.floor(Math.random() * 75) + 25);
  render();
  status.textContent = 'Ready to sort';
});

pause.addEventListener('click', () => {
  paused = !paused;
  pause.textContent = paused ? 'Resume' : 'Pause';
});

start.addEventListener('click', async () => {
  start.disabled = true;
  shuffle.disabled = true;
  pause.disabled = false;
  paused = false;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < numbers.length - 1; i++) {
    for (let j = 0; j < numbers.length - 1 - i; j++) {
      comparisons++;
      render([j, j + 1], 'compare', i);
      status.textContent = `Comparing ${numbers[j]} and ${numbers[j + 1]}`;
      await wait();

      if (numbers[j] > numbers[j + 1]) {
        [numbers[j], numbers[j + 1]] = [numbers[j + 1], numbers[j]];
        swaps++;
        render([j, j + 1], 'swap', i);
        status.textContent = 'Swapping!';
        await wait();
      }
    }
    render([], '', i + 1);
  }

  render([], '', numbers.length);
  status.textContent = `Sorted! ${comparisons} comparisons, ${swaps} swaps.`;
  start.disabled = false;
  shuffle.disabled = false;
  pause.disabled = true;
  pause.textContent = 'Pause';
});

render();