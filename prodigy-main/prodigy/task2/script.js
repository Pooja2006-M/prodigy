let startTime, interval;
let running = false;
let elapsed = 0;

const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStop');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsList = document.getElementById('laps');

function updateTime() {
  const now = Date.now();
  const time = elapsed + (now - startTime);
  const seconds = Math.floor((time / 1000) % 60).toString().padStart(2, '0');
  const minutes = Math.floor((time / (1000 * 60)) % 60).toString().padStart(2, '0');
  const hours = Math.floor((time / (1000 * 60 * 60))).toString().padStart(2, '0');
  display.textContent = `${hours}:${minutes}:${seconds}`;
}

startStopBtn.addEventListener('click', () => {
  if (!running) {
    startTime = Date.now();
    interval = setInterval(updateTime, 1000);
    startStopBtn.textContent = 'Pause';
    running = true;
  } else {
    clearInterval(interval);
    elapsed += Date.now() - startTime;
    startStopBtn.textContent = 'Start';
    running = false;
  }
});

resetBtn.addEventListener('click', () => {
  clearInterval(interval);
  startStopBtn.textContent = 'Start';
  display.textContent = '00:00:00';
  running = false;
  elapsed = 0;
  lapsList.innerHTML = '';
});

lapBtn.addEventListener('click', () => {
  if (!running) return;
  const lapTime = display.textContent;
  const li = document.createElement('li');
  li.textContent = `Lap ${lapsList.children.length + 1}: ${lapTime}`;
  lapsList.appendChild(li);
});
