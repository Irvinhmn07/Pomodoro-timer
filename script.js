let running = false;
let isWork = true;
let interval = null;
let sessions = 0;
let minutes, seconds;

const timeText    = document.querySelector('.time-text');
const statusText  = document.querySelector('.status');
const btnStart    = document.getElementById('btn-start');
const sessionsEl  = document.getElementById('sessions');
const circle      = document.querySelector('.circle-✨');
const modeButtons = document.querySelectorAll('.mode button');
const inputWork   = document.getElementById('travail-input');
const inputBreak  = document.getElementById('Pause-input');

function workTime()  { return parseInt(inputWork.value)  || 25; }
function breakTime() { return parseInt(inputBreak.value) || 5;  }

function updateDisplay() {
    let s = seconds < 10 ? '0' + seconds : seconds;
    let m = minutes < 10 ? '0' + minutes : minutes;
    timeText.textContent = m + ':' + s;
}

function setMode(work) {
    isWork = work;
    minutes = work ? workTime() : breakTime();
    seconds = 0;
    statusText.textContent = work ? 'TRAVAIL' : 'PAUSE';
    circle.style.borderColor = work ? '#ff6347' : '#47b8ff';
    circle.style.boxShadow = work
        ? '0 0 20px rgba(255,99,71,0.6), inset 0 0 15px rgba(255,99,71,0.4)'
        : '0 0 20px rgba(71,184,255,0.6), inset 0 0 15px rgba(71,184,255,0.4)';
    statusText.style.color = work ? '#ff6347' : '#47b8ff';
    updateDisplay();
}

function tick() {
    if (seconds === 0) {
        if (minutes === 0) {
            if (isWork) sessions++;
            sessionsEl.textContent = sessions + ' session(s)';
            setMode(!isWork);
            return;
        }
        minutes--;
        seconds = 59;
    } else {
        seconds--;
    }
    updateDisplay();
}

function toggleTimer() {
    if (running) {
        running = false;
        clearInterval(interval);
        btnStart.textContent = 'START';
    } else {
        running = true;
        interval = setInterval(tick, 1000);
        btnStart.textContent = 'PAUSE';
    }
}

function resetTimer() {
    running = false;
    clearInterval(interval);
    btnStart.textContent = 'START';
    setMode(true);
}

// Boutons Travail / Pause (haut)
modeButtons[0].addEventListener('click', function () {
    running = false;
    clearInterval(interval);
    btnStart.textContent = 'START';
    setMode(true);
});

modeButtons[1].addEventListener('click', function () {
    running = false;
    clearInterval(interval);
    btnStart.textContent = 'START';
    setMode(false);
});

// Mise à jour si on change les durées à l'arrêt
inputWork.addEventListener('change',  () => { if (!running) setMode(isWork); });
inputBreak.addEventListener('change', () => { if (!running) setMode(isWork); });

// Init
setMode(true);