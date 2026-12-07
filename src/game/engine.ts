import { getDriverSVG, getPassengerSVG } from './artwork';
import {
  initAudio,
  initSpeechVoices,
  playSound,
  speak,
  stopSpookyMusic,
} from './audio';
import {
  ALL_ENDINGS,
  DRIVE_DURATION_MS,
  MAX_PASSENGERS,
  PASSENGER_PALETTES,
  createInitialState,
  type DriverMood,
  type EndingType,
} from './config';
import {
  clearFinaleState,
  triggerEndingByType,
  triggerHulkEnding,
  triggerRandomEnding,
} from './endings';
import {
  calculateStopPassengers,
  generateAnswerOptions,
  getDrivingPhrase,
  getStopQuestionPhrase,
  getSuccessPhrase,
  shouldTriggerHulkEnding,
} from './rules';

const state = createInitialState();

function getEl<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing required element #${id}`);
  return el as T;
}

function buildEnvironment(): void {
  const cloudsLayer = getEl('clouds-layer');
  let cloudsHTML = '';
  for (let i = 0; i < 8; i++) {
    const left = i * 25 + (i % 2) * 5;
    const top = (i % 3) * 28;
    cloudsHTML += `
            <div style="position:absolute; left:${left}%; top:${top}%; width:14vw; height:8vh; opacity:0.9;">
                <svg viewBox="0 0 180 80" width="100%" height="100%">
                    <path d="M30 65 H145 C162 65 170 52 162 39 C156 29 142 28 134 33 C128 14 102 10 90 25 C78 14 55 18 50 35 C34 33 20 45 25 58 C26 62 28 65 30 65 Z" fill="#ffffff"/>
                </svg>
            </div>
        `;
  }
  cloudsLayer.innerHTML = cloudsHTML;

  const hillsLayer = getEl('hills-layer');
  hillsLayer.innerHTML = `
        <svg viewBox="0 0 1600 260" preserveAspectRatio="none" width="100%" height="100%">
            <path d="M0 260 L0 140 Q150 40 320 130 Q500 20 700 120 Q880 40 1100 135 Q1320 30 1600 130 L1600 260 Z" fill="#86efac"/>
            <path d="M0 260 L0 175 Q220 90 440 170 Q680 85 920 175 Q1240 80 1600 170 L1600 260 Z" fill="#4ade80"/>
        </svg>
    `;

  const cityLayer = getEl('city-layer');
  const buildingColors = [
    '#fca5a5',
    '#93c5fd',
    '#fde047',
    '#c4b5fd',
    '#fdba74',
    '#67e8f9',
  ];
  let cityHTML = '';
  for (let i = 0; i < 16; i++) {
    const left = i * 6.25;
    const h = 14 + (i % 4) * 3.5;
    const color = buildingColors[i % buildingColors.length];
    cityHTML += `
            <div style="position:absolute; bottom:0; left:${left}%; width:4.4%; height:${h}vh; background:${color}; border:3px solid #334155; border-bottom:none; border-radius:10px 10px 0 0; display:grid; grid-template-columns:repeat(2,1fr); gap:4px; padding:6px;">
                <div style="background:#fef9c3; border-radius:3px;"></div>
                <div style="background:#fef9c3; border-radius:3px;"></div>
                <div style="background:#e0f2fe; border-radius:3px;"></div>
                <div style="background:#fef9c3; border-radius:3px;"></div>
            </div>
            <div style="position:absolute; bottom:0; left:${left + 4.7}%; width:2.4%; height:11vh; display:flex; flex-direction:column; align-items:center; justify-content:flex-end;">
                <div style="width:100%; height:65%; background:#16a34a; border:2px solid #14532d; border-radius:50%;"></div>
                <div style="width:24%; height:35%; background:#78350f;"></div>
            </div>
        `;
  }
  cityLayer.innerHTML = cityHTML;

  const roadMarkings = getEl('road-markings');
  let dashes = '';
  for (let i = 0; i < 16; i++) {
    dashes += `<div class="road-dash"></div>`;
  }
  roadMarkings.innerHTML = dashes;

  const windowsZone = getEl('passenger-windows-zone');
  let windowsHTML = '';
  for (let w = 0; w < 10; w++) {
    const seat1 = w * 2;
    const seat2 = w * 2 + 1;
    windowsHTML += `
            <div class="passenger-window">
                <div class="seat-slot" id="seat-${seat1}"></div>
                <div class="seat-slot" id="seat-${seat2}"></div>
            </div>
        `;
  }
  windowsZone.innerHTML = windowsHTML;

  getEl('start-driver-preview').innerHTML = getDriverSVG('driving');
  getEl('win-driver-preview').innerHTML = getDriverSVG('celebrating');
}

function setDriverMood(mood: DriverMood): void {
  state.driverMood = mood;
  const container = getEl('driver-svg-container');
  const sigh = getEl('sigh-bubble');

  container.classList.remove('celebrating', 'impatient');
  sigh.classList.remove('active');

  if (mood === 'celebrating') {
    container.classList.add('celebrating');
  } else if (mood === 'impatient') {
    container.classList.add('impatient');
    sigh.classList.add('active');
  }

  container.innerHTML = getDriverSVG(mood);
}

function renderBusPassengers(): void {
  getEl('hud-count').textContent = String(state.passengersInBus);

  for (let i = 0; i < MAX_PASSENGERS; i++) {
    const slot = document.getElementById(`seat-${i}`);
    if (!slot) continue;

    if (i < state.passengerAvatars.length) {
      if (!slot.hasChildNodes()) {
        slot.innerHTML = getPassengerSVG(state.passengerAvatars[i], false);
      }
    } else {
      slot.innerHTML = '';
    }
  }
}

function renderWaitingPassengers(count: number): void {
  const waitingArea = getEl('waiting-area');
  waitingArea.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const avatarIdx = (state.passengersInBus + i) % PASSENGER_PALETTES.length;
    const div = document.createElement('div');
    div.className = 'waiting-person';
    div.id = `waiting-person-${i}`;
    div.innerHTML = getPassengerSVG(avatarIdx, true);
    waitingArea.appendChild(div);
  }
}

function launchConfetti(amount = 40): void {
  const layer = getEl('confetti-layer');
  const colors = [
    '#ef4444',
    '#facc15',
    '#3b82f6',
    '#22c55e',
    '#a855f7',
    '#f97316',
    '#ec4899',
  ];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = `${10 + Math.random() * 10}px`;
    piece.style.height = `${10 + Math.random() * 10}px`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '3px';
    piece.style.animationDuration = `${1.6 + Math.random() * 1.8}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    layer.appendChild(piece);

    window.setTimeout(() => {
      piece.remove();
    }, 3800);
  }
}

function resetGame(): void {
  if (state.driveTimer !== null) {
    window.clearTimeout(state.driveTimer);
    state.driveTimer = null;
  }
  clearFinaleState(state);

  state.passengersInBus = 1;
  state.passengerAvatars = [0];
  state.waitingAtStop = 0;
  state.stopWorldX = null;
  state.busSpeed = 0;
  state.targetSpeed = 0;
  state.wrongAnswersCount = 0;

  for (let i = 0; i < MAX_PASSENGERS; i++) {
    const slot = document.getElementById(`seat-${i}`);
    if (slot) slot.innerHTML = '';
  }

  renderBusPassengers();
  getEl('win-screen').style.display = 'none';
  getEl('answers-bar').classList.remove('visible');
  getEl('math-problem-card').classList.remove('visible', 'solved');
  getEl('bus-door').classList.remove('open');
  getEl('bus-stop-group').style.left = '115vw';
  getEl('confetti-layer').innerHTML = '';

  startDrivingPhase();
}

function startDrivingPhase(): void {
  state.phase = 'DRIVING';
  setDriverMood('driving');

  getEl('bus-wrapper').classList.add('driving');
  getEl('wheel-rear').classList.add('spinning');
  getEl('wheel-front').classList.add('spinning');
  getEl('bus-door').classList.remove('open');

  getEl('math-problem-card').classList.remove('visible', 'solved');
  getEl('answers-bar').classList.remove('visible');

  const statusPill = getEl('driving-status-pill');
  const statusText = getEl('driving-status-text');
  statusPill.style.display = 'flex';

  const frase = getDrivingPhrase(state.passengersInBus);
  statusText.textContent = frase;
  playSound(state, 'horn');
  speak(state, frase);

  state.targetSpeed = Math.max(360, window.innerWidth * 0.36);

  if (state.driveTimer !== null) {
    window.clearTimeout(state.driveTimer);
  }
  state.driveTimer = window.setTimeout(() => {
    spawnNextBusStop();
  }, DRIVE_DURATION_MS - 1300);
}

function spawnNextBusStop(): void {
  state.phase = 'STOPPING';
  state.waitingAtStop = calculateStopPassengers(state.passengersInBus);
  state.correctAnswer = state.passengersInBus + state.waitingAtStop;

  renderWaitingPassengers(state.waitingAtStop);

  const stopEl = getEl('bus-stop-group');
  stopEl.style.left = '105vw';
  state.stopWorldX = window.innerWidth * 1.05;
}

function arriveAtStop(): void {
  state.phase = 'QUESTION';
  state.busSpeed = 0;
  state.targetSpeed = 0;

  getEl('bus-wrapper').classList.remove('driving');
  getEl('wheel-rear').classList.remove('spinning');
  getEl('wheel-front').classList.remove('spinning');
  getEl('bus-door').classList.add('open');

  getEl('driving-status-pill').style.display = 'none';
  const mathCard = getEl('math-problem-card');
  getEl('op-a').textContent = String(state.passengersInBus);
  getEl('op-b').textContent = String(state.waitingAtStop);
  getEl('op-result').textContent = '?';
  mathCard.classList.remove('solved');
  mathCard.classList.add('visible');

  const options = generateAnswerOptions(state.correctAnswer);
  const buttons = document.querySelectorAll<HTMLButtonElement>('.answer-btn');
  buttons.forEach((btn, idx) => {
    btn.textContent = String(options[idx]);
    btn.dataset.value = String(options[idx]);
    btn.classList.remove('wrong', 'correct');
    btn.disabled = false;
  });

  getEl('answers-bar').classList.add('visible');
  speak(state, getStopQuestionPhrase(state.passengersInBus, state.waitingAtStop));
}

function boardPassengersOneByOne(
  countToBoard: number,
  onComplete: () => void
): void {
  let boarded = 0;

  function step(): void {
    if (boarded >= countToBoard) {
      onComplete();
      return;
    }

    const personEl = document.getElementById(`waiting-person-${boarded}`);
    if (personEl) {
      personEl.classList.add('boarding');
      personEl.style.transform = 'translateX(-110px) scale(0.75)';
      personEl.style.opacity = '0';
    }

    window.setTimeout(() => {
      playSound(state, 'pop');
      const newAvatarIdx =
        state.passengerAvatars.length % PASSENGER_PALETTES.length;
      state.passengerAvatars.push(newAvatarIdx);
      state.passengersInBus++;
      renderBusPassengers();

      boarded++;
      step();
    }, 420);
  }

  window.setTimeout(step, 350);
}

function handleAnswerClick(btn: HTMLButtonElement): void {
  if (state.phase !== 'QUESTION') return;
  initAudio();

  const chosen = parseInt(btn.dataset.value ?? '', 10);

  if (chosen === state.correctAnswer) {
    state.phase = 'BOARDING';
    btn.classList.add('correct');

    document
      .querySelectorAll<HTMLButtonElement>('.answer-btn')
      .forEach((b) => {
        b.disabled = true;
      });

    const mathCard = getEl('math-problem-card');
    getEl('op-result').textContent = String(state.correctAnswer);
    mathCard.classList.add('solved');

    setDriverMood('celebrating');
    playSound(state, 'success');
    launchConfetti(35);

    const a = state.passengersInBus;
    const b = state.waitingAtStop;
    const total = state.correctAnswer;

    let speechFinished = false;
    let boardingFinished = false;

    const proceedToNextScene = () => {
      if (!speechFinished || !boardingFinished) return;
      window.setTimeout(() => {
        getEl('answers-bar').classList.remove('visible');
        if (state.passengersInBus >= MAX_PASSENGERS) {
          triggerRandomEnding(state, launchConfetti);
        } else {
          startDrivingPhase();
        }
      }, 650);
    };

    speak(state, getSuccessPhrase(a, b, total), () => {
      speechFinished = true;
      proceedToNextScene();
    });

    boardPassengersOneByOne(b, () => {
      boardingFinished = true;
      proceedToNextScene();
    });
  } else {
    btn.classList.add('wrong');
    btn.disabled = true;
    state.wrongAnswersCount++;
    setDriverMood('impatient');
    playSound(state, 'wrong');

    if (shouldTriggerHulkEnding(state.wrongAnswersCount)) {
      document
        .querySelectorAll<HTMLButtonElement>('.answer-btn')
        .forEach((b) => {
          b.disabled = true;
        });
      window.setTimeout(() => {
        triggerHulkEnding(state);
      }, 450);
      return;
    }

    const frasesAnimo = [
      `Inténtalo otra vez. ¿Cuánto es ${state.passengersInBus} más ${state.waitingAtStop}?`,
      'Cuenta bien los pasajeros y prueba otro número.',
      `El conductor espera... ¿Cuánto suman ${state.passengersInBus} más ${state.waitingAtStop}?`,
    ];
    const msg = frasesAnimo[Math.floor(Math.random() * frasesAnimo.length)];
    speak(state, msg);
  }
}

function gameLoop(timestamp: number): void {
  if (!state.lastFrameTime) state.lastFrameTime = timestamp;
  const dt = Math.min((timestamp - state.lastFrameTime) / 1000, 0.1);
  state.lastFrameTime = timestamp;

  if (state.phase === 'DRIVING' || state.phase === 'STOPPING') {
    state.busSpeed +=
      (state.targetSpeed - state.busSpeed) * Math.min(1, dt * 6);
    const movePx = state.busSpeed * dt;
    state.scrollDistance += movePx;

    const w = window.innerWidth;
    const cloudOffset = -(state.scrollDistance * 0.12) % w;
    const hillOffset = -(state.scrollDistance * 0.3) % w;
    const cityOffset = -(state.scrollDistance * 0.65) % w;
    const roadOffset = -(state.scrollDistance * 1.15) % w;

    getEl('clouds-layer').style.transform = `translate3d(${cloudOffset}px, 0, 0)`;
    getEl('hills-layer').style.transform = `translate3d(${hillOffset}px, 0, 0)`;
    getEl('city-layer').style.transform = `translate3d(${cityOffset}px, 0, 0)`;
    getEl('road-markings').style.transform = `translate3d(${roadOffset}px, 0, 0)`;

    if (state.phase === 'STOPPING' && state.stopWorldX !== null) {
      state.stopWorldX -= movePx * 1.15;
      const stopEl = getEl('bus-stop-group');
      const targetStopX = w * 0.63;

      if (state.stopWorldX <= targetStopX) {
        state.stopWorldX = targetStopX;
        stopEl.style.left = '63vw';
        arriveAtStop();
      } else {
        stopEl.style.left = `${state.stopWorldX}px`;
      }
    }
  }

  requestAnimationFrame(gameLoop);
}

export function initGame(): void {
  initSpeechVoices();
  buildEnvironment();

  getEl('btn-start-game').addEventListener('click', () => {
    initAudio();
    getEl('start-screen').style.display = 'none';
    resetGame();
  });

  getEl('btn-play-again').addEventListener('click', () => {
    initAudio();
    resetGame();
  });

  document
    .querySelectorAll<HTMLButtonElement>('.answer-btn')
    .forEach((btn) => {
      btn.addEventListener('click', () => handleAnswerClick(btn));
    });

  getEl('btn-repeat-voice').addEventListener('click', () => {
    initAudio();
    if (state.lastSpokenText) {
      speak(state, state.lastSpokenText);
    }
  });

  getEl('btn-mute').addEventListener('click', (e) => {
    const button = e.currentTarget as HTMLButtonElement;
    state.soundEnabled = !state.soundEnabled;
    button.textContent = state.soundEnabled ? '🎵' : '🔇';
    if (!state.soundEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      stopSpookyMusic(state);
    }
  });

  getEl('btn-restart').addEventListener('click', () => {
    initAudio();
    resetGame();
  });

  const params = new URLSearchParams(window.location.search);
  const forcedEnding = params.get('ending') as EndingType | null;
  if (forcedEnding && ALL_ENDINGS.includes(forcedEnding)) {
    getEl('start-screen').style.display = 'none';
    state.passengersInBus = MAX_PASSENGERS;
    state.passengerAvatars = Array.from(
      { length: MAX_PASSENGERS },
      (_, idx) => idx % PASSENGER_PALETTES.length
    );
    renderBusPassengers();
    triggerEndingByType(state, forcedEnding, launchConfetti);
  } else if (params.get('autostart') === '1') {
    getEl('start-screen').style.display = 'none';
    resetGame();
  }

  requestAnimationFrame(gameLoop);
}
