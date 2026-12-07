const root = document.documentElement;
const toggleBtn = document.getElementById('toggleBtn');
const reverseBtn = document.getElementById('reverseBtn');
const speedSlider = document.getElementById('speedSlider');
const timeVal = document.getElementById('timeVal');
const telemetry = document.getElementById('telemetry');

let isPaused = false;
let isReversed = false;

function updateTelemetry(timeSeconds) {
  const styles = getComputedStyle(root);
  const track = parseFloat(styles.getPropertyValue('--track'));
  const diameter = parseFloat(styles.getPropertyValue('--d'));
  
  const distance = track - diameter;
  const radius = diameter / 2;
  const totalRadians = distance / radius;
  const revolutions = totalRadians / (2 * Math.PI);
  const linearSpeed = distance / timeSeconds;
  const angularVelocity = totalRadians / timeSeconds;

  telemetry.innerHTML = `
    <strong>Distance:</strong> ${distance}px &nbsp;|&nbsp; 
    <strong>Revolutions:</strong> ${revolutions.toFixed(2)} &nbsp;|&nbsp; 
    <strong>Speed:</strong> ${linearSpeed.toFixed(0)} px/s (${angularVelocity.toFixed(2)} rad/s)
  `;
}

toggleBtn.addEventListener('click', () => {
  isPaused = !isPaused;
  root.style.setProperty('--play-state', isPaused ? 'paused' : 'running');
  toggleBtn.textContent = isPaused ? 'Play' : 'Pause';
});

reverseBtn.addEventListener('click', () => {
  isReversed = !isReversed;
  root.style.setProperty('--direction', isReversed ? 'reverse' : 'normal');
});

speedSlider.addEventListener('input', (e) => {
  const newTime = parseFloat(e.target.value);
  timeVal.textContent = `${newTime.toFixed(1)}s`;
  root.style.setProperty('--time', `${newTime}s`);
  updateTelemetry(newTime);
});

// Initialize telemetry on load
updateTelemetry(4);