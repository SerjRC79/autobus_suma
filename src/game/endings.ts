import {
  getEnemySVG,
  getHeroActionSVG,
  getMartianUfoSVG,
} from './artwork';
import { playSound, speak, startSpookyMusic, stopSpookyMusic } from './audio';
import type { EndingType, GameState } from './config';
import { pickNextEnding } from './rules';

function getEl<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing required element #${id}`);
  return el as T;
}

function scheduleFinaleStep(
  state: GameState,
  delayMs: number,
  fn: () => void
): void {
  const id = window.setTimeout(fn, delayMs);
  state.finaleTimers.push(id);
}

function triggerScreenQuake(): void {
  const world = getEl('game-world');
  world.classList.remove('screen-quake');
  void world.offsetWidth;
  world.classList.add('screen-quake');
}

export function clearFinaleState(state: GameState): void {
  state.finaleTimers.forEach((t) => window.clearTimeout(t));
  state.finaleTimers = [];
  stopSpookyMusic(state);

  const world = getEl('game-world');
  world.classList.remove(
    'theme-alien',
    'theme-zombie',
    'theme-supernova',
    'screen-quake'
  );

  const sunEl = document.querySelector<HTMLElement>('.sun');
  if (sunEl) sunEl.style.opacity = '';

  document.getElementById('cosmos-overlay')?.remove();
  document.getElementById('white-flash-overlay')?.remove();

  const stage = getEl('finale-stage');
  stage.classList.remove('active');

  getEl('driver-svg-container').style.visibility = 'visible';

  const busWrapper = getEl('bus-wrapper');
  busWrapper.style.animation = '';
  busWrapper.style.transform = '';
  busWrapper.style.opacity = '1';

  getEl('finale-props').innerHTML = '';

  const hero = getEl('hero-fighter');
  hero.innerHTML = '';
  hero.style.animation = '';
  hero.style.transform = '';
  hero.style.transition = '';
  hero.style.left = '';
  hero.style.bottom = '';
  hero.style.width = '';
  hero.style.maxWidth = '';
  hero.style.height = '';
  hero.style.maxHeight = '';

  getEl('enemies-container').innerHTML = '';
  getEl('fx-layer').innerHTML = '';
  document
    .querySelectorAll('.passenger-window')
    .forEach((w) => w.classList.remove('cheering'));
}

function showComicImpact(
  xVw: number,
  yVh: number,
  text: string,
  color = '#facc15'
): void {
  const fxLayer = getEl('fx-layer');
  const el = document.createElement('div');
  el.textContent = text;
  el.style.cssText = `
        position:absolute; left:${xVw}vw; bottom:${yVh}vh;
        font-size:clamp(1.8rem, 4.5vh, 3rem); font-weight:900;
        color:${color}; text-shadow: 3px 3px 0 #0f172a, -2px -2px 0 #0f172a;
        animation: comicImpactPop 0.75s ease-out forwards; z-index:29;
    `;
  fxLayer.appendChild(el);
  window.setTimeout(() => el.remove(), 800);
}

function fireLaserBeam(
  x1Vw: number,
  y1Vh: number,
  x2Vw: number,
  color: string
): void {
  const fxLayer = getEl('fx-layer');
  const beam = document.createElement('div');
  const widthVw = Math.max(8, x2Vw - x1Vw);
  beam.style.cssText = `
        position:absolute; left:${x1Vw}vw; bottom:${y1Vh}vh;
        width:${widthVw}vw; height:12px; border-radius:999px;
        background:#ffffff; box-shadow: 0 0 18px 6px ${color};
        z-index:28; transition: opacity 0.3s ease;
    `;
  fxLayer.appendChild(beam);
  window.setTimeout(() => {
    beam.style.opacity = '0';
  }, 180);
  window.setTimeout(() => beam.remove(), 480);
}

function fireAngledBeam(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: string,
  thickness = 10,
  durationMs = 320
): void {
  const fxLayer = getEl('fx-layer');
  const dx = toX - fromX;
  const dy = toY - fromY;
  const length = Math.hypot(dx, dy);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  const beam = document.createElement('div');
  beam.style.cssText = `
        position:absolute; left:${fromX}vw; top:${fromY}vh;
        width:${length}vw; height:${thickness}px; border-radius:999px;
        background:#ffffff; box-shadow: 0 0 18px 6px ${color};
        transform-origin: left center;
        transform: rotate(${angleDeg}deg);
        z-index:28; transition: opacity 0.25s ease;
    `;
  fxLayer.appendChild(beam);
  window.setTimeout(() => {
    beam.style.opacity = '0';
  }, Math.max(100, durationMs - 160));
  window.setTimeout(() => beam.remove(), durationMs + 160);
}

function spawnExplosionBurst(centerXVw: number, centerYVh: number): void {
  const fxLayer = getEl('fx-layer');

  const ring = document.createElement('div');
  ring.style.cssText = `
        position:absolute; left:${centerXVw}vw; top:${centerYVh}vh;
        width:22vw; height:22vw; max-width:260px; max-height:260px;
        border-radius:50%;
        background: radial-gradient(circle, #ffffff 0%, #fef08a 30%, #f97316 65%, rgba(239,68,68,0) 100%);
        animation: explosionRing 0.85s ease-out forwards;
        z-index:29;
    `;
  fxLayer.appendChild(ring);
  window.setTimeout(() => ring.remove(), 900);

  const colors = ['#facc15', '#f97316', '#ef4444', '#94a3b8', '#38bdf8'];
  for (let i = 0; i < 16; i++) {
    const piece = document.createElement('div');
    const angle = (Math.PI * 2 * i) / 16;
    const dist = 110 + Math.random() * 140;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    piece.style.cssText = `
            position:absolute; left:${centerXVw}vw; top:${centerYVh}vh;
            width:${12 + Math.random() * 12}px; height:${10 + Math.random() * 10}px;
            background:${colors[i % colors.length]}; border:2px solid #0f172a; border-radius:4px;
            transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease-out;
            z-index:29;
        `;
    fxLayer.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translate(${dx}px, ${dy}px) rotate(${(Math.random() - 0.5) * 720}deg)`;
      piece.style.opacity = '0';
    });
    window.setTimeout(() => piece.remove(), 900);
  }
}

function spawnSteamPuff(xVw: number, yVh: number): void {
  const fxLayer = getEl('fx-layer');
  const puff = document.createElement('div');
  puff.textContent = '💨';
  puff.style.cssText = `
        position:absolute; left:${xVw}vw; top:${yVh}vh;
        font-size:clamp(2.4rem, 6vh, 4rem);
        animation: steamPuff 0.7s ease-out forwards;
        z-index:29;
    `;
  fxLayer.appendChild(puff);
  window.setTimeout(() => puff.remove(), 750);
}

function spawnBusDebris(): void {
  const fxLayer = getEl('fx-layer');
  const colors = ['#facc15', '#ef4444', '#334155', '#bae6fd', '#eab308'];
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement('div');
    const dx = (Math.random() - 0.5) * 420;
    const dy = -80 - Math.random() * 240;
    piece.style.cssText = `
            position:absolute; left:${32 + (Math.random() - 0.5) * 20}vw; bottom:${22 + Math.random() * 14}vh;
            width:${16 + Math.random() * 18}px; height:${12 + Math.random() * 14}px;
            background:${colors[i % colors.length]}; border:3px solid #0f172a; border-radius:4px;
            transition: transform 0.95s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.95s ease-out;
            z-index:29;
        `;
    fxLayer.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translate(${dx}px, ${dy}px) rotate(${(Math.random() - 0.5) * 720}deg)`;
      piece.style.opacity = '0';
    });
    window.setTimeout(() => piece.remove(), 1000);
  }
}

function spawnZombiePieces(xVw: number, yVh: number): void {
  const fxLayer = getEl('fx-layer');
  const colors = ['#84cc16', '#6366f1', '#facc15', '#4ade80'];
  for (let p = 0; p < 8; p++) {
    const piece = document.createElement('div');
    const dx = (Math.random() - 0.5) * 180;
    const dy = -40 - Math.random() * 140;
    piece.style.cssText = `
            position:absolute; left:${xVw}vw; bottom:${yVh}vh;
            width:18px; height:18px; border-radius:6px;
            background:${colors[p % colors.length]}; border:2px solid #0f172a;
            transition: transform 0.65s ease-out, opacity 0.65s ease-out;
            z-index:29;
        `;
    fxLayer.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.random() * 360}deg)`;
      piece.style.opacity = '0';
    });
    window.setTimeout(() => piece.remove(), 700);
  }
}

function finishFinaleToWinScreen(
  state: GameState,
  titleText: string,
  subtitleHtml: string
): void {
  clearFinaleState(state);
  getEl('win-title').textContent = titleText;
  getEl('win-subtitle').innerHTML = subtitleHtml;
  getEl('win-screen').style.display = 'flex';
}

/* ==================== FINAL 1: ALIENÍGENAS + PISTOLA LÁSER ==================== */
function runAlienEnding(
  state: GameState,
  launchConfetti: (amount?: number) => void
): void {
  const world = getEl('game-world');
  world.classList.add('theme-alien');

  const banner = getEl('finale-banner');
  banner.textContent = '🛸 ¡INVASIÓN ALIENÍGENA! 👽';
  speak(state, '¡Cuidado! ¡Llegan los extraterrestres!');
  playSound(state, 'ufo');

  const props = getEl('finale-props');
  props.innerHTML = `
        <div id="ufo-ship" style="position:absolute; top:-25vh; left:68vw; width:22vw; max-width:260px; transition: top 1.4s cubic-bezier(0.22, 1, 0.36, 1);">
            <svg viewBox="0 0 240 120" width="100%" height="100%" style="animation: ufoHover 1.6s infinite ease-in-out;">
                <ellipse cx="120" cy="48" rx="46" ry="30" fill="#bae6fd" stroke="#0284c7" stroke-width="4" opacity="0.9"/>
                <ellipse cx="120" cy="64" rx="108" ry="26" fill="#94a3b8" stroke="#1e293b" stroke-width="4"/>
                <circle cx="55" cy="64" r="7" fill="#facc15"/>
                <circle cx="95" cy="69" r="7" fill="#4ade80"/>
                <circle cx="145" cy="69" r="7" fill="#f472b6"/>
                <circle cx="185" cy="64" r="7" fill="#38bdf8"/>
            </svg>
        </div>
    `;

  scheduleFinaleStep(state, 150, () => {
    const ufo = document.getElementById('ufo-ship');
    if (ufo) ufo.style.top = '18vh';
  });

  scheduleFinaleStep(state, 1200, () => {
    const enemies = getEl('enemies-container');
    enemies.innerHTML = `
            <div class="enemy-actor" id="alien-0" style="left:72vw; transform:scale(0.1); opacity:0;">${getEnemySVG('alien')}</div>
            <div class="enemy-actor" id="alien-1" style="left:84vw; transform:scale(0.1); opacity:0;">${getEnemySVG('alien')}</div>
        `;
    window.setTimeout(() => {
      ['alien-0', 'alien-1'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.style.transform = 'scale(1)';
          el.style.opacity = '1';
        }
      });
    }, 80);
  });

  scheduleFinaleStep(state, 1900, () => {
    getEl('driver-svg-container').style.visibility = 'hidden';
    const hero = getEl('hero-fighter');
    hero.style.left = '54vw';
    hero.innerHTML = getHeroActionSVG('laser');
  });

  scheduleFinaleStep(state, 2900, () => {
    fireLaserBeam(64, 21, 74, '#38bdf8');
    playSound(state, 'laser');
    showComicImpact(72, 26, '¡ZAP!', '#38bdf8');
    const a0 = document.getElementById('alien-0');
    if (a0) {
      a0.style.filter = 'brightness(3) hue-rotate(180deg)';
      a0.style.transform = 'scale(0) rotate(360deg)';
      a0.style.opacity = '0';
    }
  });

  scheduleFinaleStep(state, 4100, () => {
    fireLaserBeam(64, 21, 86, '#f472b6');
    playSound(state, 'laser');
    showComicImpact(84, 26, '¡PIU-PIU!', '#f472b6');
    const a1 = document.getElementById('alien-1');
    if (a1) {
      a1.style.filter = 'brightness(3) hue-rotate(90deg)';
      a1.style.transform = 'scale(0) rotate(-360deg)';
      a1.style.opacity = '0';
    }
  });

  scheduleFinaleStep(state, 5200, () => {
    playSound(state, 'ufo');
    const ufo = document.getElementById('ufo-ship');
    if (ufo) ufo.style.top = '-35vh';
    banner.textContent = '🎉 ¡EL CONDUCTOR NOS HA SALVADO! 🎉';
    launchConfetti(90);
    playSound(state, 'victory');
    speak(
      state,
      '¡Bravo! El conductor ha salvado el mundo de los extraterrestres.'
    );
  });

  scheduleFinaleStep(state, 8400, () => {
    finishFinaleToWinScreen(
      state,
      '¡Invasión Alienígena Derrotada! 🛸',
      '¡Increíble! Has llegado a los <strong>20 pasajeros</strong> y nuestro conductor ha desintegrado a los extraterrestres con su pistola láser.'
    );
  });
}

/* ==================== FINAL 2: NINJAS + KARATE ==================== */
function runNinjaEnding(
  state: GameState,
  launchConfetti: (amount?: number) => void
): void {
  const banner = getEl('finale-banner');
  banner.textContent = '🥷 ¡EMBOSCADA NINJA! 🥋';
  speak(state, '¡Atención! ¡Cuatro ninjas bloquean el camino!');

  const enemies = getEl('enemies-container');
  let html = '';
  for (let i = 0; i < 4; i++) {
    html += `<div class="enemy-actor" id="ninja-${i}" style="left:${66 + i * 7.5}vw; animation: ninjaFlip 0.7s ease-out;">${getEnemySVG('ninja')}</div>`;
  }
  enemies.innerHTML = html;

  getEl('driver-svg-container').style.visibility = 'hidden';
  const hero = getEl('hero-fighter');
  hero.style.left = '54vw';
  hero.innerHTML = getHeroActionSVG('karate');

  const cries = ['¡KIAI!', '¡ZAS!', '¡PUM!', '¡HI-YA!'];
  for (let i = 0; i < 4; i++) {
    scheduleFinaleStep(state, 1400 + i * 950, () => {
      const targetX = 63 + i * 7.5;
      hero.style.left = `${targetX}vw`;
      hero.style.transform = 'scale(1.12) rotate(6deg)';
      playSound(state, 'karate');
      showComicImpact(targetX + 3, 24, cries[i], '#ef4444');

      const ninja = document.getElementById(`ninja-${i}`);
      if (ninja) {
        ninja.style.transform =
          'translate(140px, -260px) rotate(540deg) scale(0.3)';
        ninja.style.opacity = '0';
      }
      window.setTimeout(() => {
        hero.style.transform = 'scale(1) rotate(0deg)';
      }, 250);
    });
  }

  scheduleFinaleStep(state, 5500, () => {
    banner.textContent = '🥋 ¡MAESTRO DE TAEKWONDO! 🎉';
    launchConfetti(90);
    playSound(state, 'victory');
    speak(
      state,
      '¡Genial! Nuestro conductor ha vencido a los cuatro ninjas en un abrir y cerrar de ojos.'
    );
  });

  scheduleFinaleStep(state, 8600, () => {
    finishFinaleToWinScreen(
      state,
      '¡Victoria Ninja! 🥋',
      '¡Has completado los <strong>20 pasajeros</strong> y el conductor ha vencido a todos los ninjas!'
    );
  });
}

/* ==================== FINAL 3: ZOMBIS + MOTOSIERRA ==================== */
function runZombieEnding(
  state: GameState,
  launchConfetti: (amount?: number) => void
): void {
  const world = getEl('game-world');
  world.classList.add('theme-zombie');

  const banner = getEl('finale-banner');
  banner.textContent = '🧟 ¡INVASIÓN ZOMBI! 🪚';
  startSpookyMusic(state);
  speak(state, '¡Oh no! ¡Cuatro zombis se acercan al autobús!');

  const enemies = getEl('enemies-container');
  let html = '';
  for (let i = 0; i < 4; i++) {
    html += `<div class="enemy-actor" id="zombie-${i}" style="left:${66 + i * 7.5}vw;">${getEnemySVG('zombie')}</div>`;
  }
  enemies.innerHTML = html;

  getEl('driver-svg-container').style.visibility = 'hidden';
  const hero = getEl('hero-fighter');
  hero.style.left = '53vw';
  hero.innerHTML = getHeroActionSVG('chainsaw');

  for (let i = 0; i < 4; i++) {
    scheduleFinaleStep(state, 1500 + i * 950, () => {
      const targetX = 62 + i * 7.5;
      hero.style.left = `${targetX}vw`;
      playSound(state, 'chainsaw');
      showComicImpact(targetX + 4, 24, '¡BRRR-ZAS!', '#84cc16');
      spawnZombiePieces(targetX + 4, 16);

      const zombie = document.getElementById(`zombie-${i}`);
      if (zombie) {
        zombie.style.transform = 'scale(0) rotate(180deg)';
        zombie.style.opacity = '0';
      }
    });
  }

  scheduleFinaleStep(state, 5600, () => {
    stopSpookyMusic(state);
    world.classList.remove('theme-zombie');
    banner.textContent = '🎉 ¡RUTA DESPEJADA! 🚌';
    launchConfetti(90);
    playSound(state, 'victory');
    speak(
      state,
      '¡Fantástico! El conductor ha hecho papilla a los zombis con su motosierra y los veinte pasajeros están a salvo.'
    );
  });

  scheduleFinaleStep(state, 8700, () => {
    finishFinaleToWinScreen(
      state,
      '¡Zombis Derrotados! 🎉',
      '¡Has llenado el autobús con <strong>20 pasajeros</strong> y el conductor ha despejado la carretera de zombis!'
    );
  });
}

/* ==================== FINAL 4 (NUEVA 1): MARCIANOS + PLATILLO + BAZOOKA ==================== */
function runMartianUfoEnding(
  state: GameState,
  launchConfetti: (amount?: number) => void
): void {
  const world = getEl('game-world');
  world.classList.add('theme-alien');

  const banner = getEl('finale-banner');
  banner.textContent = '🛸 ¡LOS MARCIANOS NOS INVADEN! 👽';
  speak(state, 'Oh, los marcianos nos invaden');
  playSound(state, 'ufo');

  // Platillo volante con marcianito verde dentro entrando por el cielo
  const props = getEl('finale-props');
  props.innerHTML = `
        <div id="martian-ufo" style="position:absolute; top:-26vh; left:68vw; width:26vw; max-width:300px; min-width:190px; transition: top 1.3s cubic-bezier(0.22, 1, 0.36, 1), left 1.1s ease-in-out;">
            ${getMartianUfoSVG()}
        </div>
    `;

  scheduleFinaleStep(state, 120, () => {
    const ufo = document.getElementById('martian-ufo');
    if (ufo) ufo.style.top = '18vh';
  });

  // El platillo dispara rayos láser
  scheduleFinaleStep(state, 1550, () => {
    playSound(state, 'laser');
    fireAngledBeam(78, 33, 46, 56, '#ef4444', 10, 360);
    showComicImpact(44, 42, '¡ZAP!', '#ef4444');
  });

  scheduleFinaleStep(state, 2250, () => {
    playSound(state, 'laser');
    fireAngledBeam(78, 33, 56, 70, '#4ade80', 10, 360);
    showComicImpact(54, 28, '¡PIU!', '#4ade80');
  });

  // Sale el conductor con su bazooka
  scheduleFinaleStep(state, 2900, () => {
    getEl('driver-svg-container').style.visibility = 'hidden';
    const hero = getEl('hero-fighter');
    hero.style.left = '54vw';
    hero.style.width = '18vw';
    hero.style.maxWidth = '240px';
    hero.innerHTML = getHeroActionSVG('bazooka');
  });

  // Dispara el cohete del bazooka hacia el platillo volante
  scheduleFinaleStep(state, 3900, () => {
    playSound(state, 'rocket');
    const fxLayer = getEl('fx-layer');
    const rocket = document.createElement('div');
    rocket.innerHTML = `
            <svg viewBox="0 0 80 34" width="76" height="32">
                <ellipse cx="14" cy="17" rx="14" ry="8" fill="#facc15" opacity="0.9"/>
                <rect x="20" y="9" width="38" height="16" rx="6" fill="#4d7c0f" stroke="#1a2e05" stroke-width="3"/>
                <path d="M58 6 L78 17 L58 28 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
            </svg>
        `;
    rocket.style.cssText = `
            position:absolute; left:65vw; top:60dvh;
            transform: rotate(-32deg);
            transition: left 0.55s linear, top 0.55s linear;
            z-index:29;
        `;
    fxLayer.appendChild(rocket);
    requestAnimationFrame(() => {
      rocket.style.left = '76vw';
      rocket.style.top = '26vh';
    });
    window.setTimeout(() => rocket.remove(), 600);
  });

  // El platillo explota con sonido de explosión
  scheduleFinaleStep(state, 4480, () => {
    playSound(state, 'explosion');
    triggerScreenQuake();
    spawnExplosionBurst(79, 28);
    showComicImpact(72, 62, '¡KABOOM! 💥', '#facc15');
    const ufo = document.getElementById('martian-ufo');
    if (ufo) {
      ufo.style.opacity = '0';
      ufo.style.transform = 'scale(1.4)';
    }
  });

  // Voz final y celebración
  scheduleFinaleStep(state, 5500, () => {
    world.classList.remove('theme-alien');
    banner.textContent = '🌍 ¡LA TIERRA VUELVE A SER UN LUGAR SEGURO! 🎉';
    launchConfetti(95);
    playSound(state, 'victory');
    speak(state, 'Bien, la Tierra vuelve a ser un lugar seguro');
  });

  scheduleFinaleStep(state, 8900, () => {
    finishFinaleToWinScreen(
      state,
      '¡Platillo Volante Destruido! 💥',
      '¡Genial! Has llenado el autobús con <strong>20 pasajeros</strong> y el conductor ha hecho explotar el platillo marciano con su bazooka.'
    );
  });
}

/* ==================== FINAL 5 (NUEVA 2): SUPERNOVA + MANGUERA + 5s COSMOS ==================== */
function showCosmosOverlay(): void {
  const cosmos = document.createElement('div');
  cosmos.id = 'cosmos-overlay';
  cosmos.className = 'cosmos-overlay';

  let content = `
        <div class="cosmos-nebula" style="left:12vw; top:18vh; width:38vw; height:38vw; background:#7c3aed;"></div>
        <div class="cosmos-nebula" style="right:10vw; bottom:12vh; width:42vw; height:32vw; background:#0284c7;"></div>
        <div class="cosmos-nebula" style="left:45vw; top:48vh; width:30vw; height:24vw; background:#ea580c; opacity:0.28;"></div>
    `;

  for (let i = 0; i < 95; i++) {
    const x = (i * 37.3 + (i % 7) * 9) % 100;
    const y = (i * 53.7 + (i % 5) * 11) % 100;
    const size = 2 + (i % 4) * 1.4;
    const dur = 1.6 + (i % 5) * 0.6;
    const delay = (i % 6) * 0.35;
    content += `<div class="cosmos-star" style="left:${x}vw; top:${y}vh; width:${size}px; height:${size}px; animation-duration:${dur}s; animation-delay:${delay}s;"></div>`;
  }

  const dustColors = ['#fde68a', '#fb923c', '#94a3b8', '#c084fc', '#f59e0b'];
  for (let j = 0; j < 42; j++) {
    const x = (j * 29.1 + 7) % 96;
    const y = (j * 41.7 + 13) % 94;
    const size = 5 + (j % 5) * 3.5;
    const color = dustColors[j % dustColors.length];
    const dur = 2.8 + (j % 4) * 0.9;
    content += `<div class="planet-dust" style="left:${x}vw; top:${y}vh; width:${size}px; height:${size * 0.72}px; background:${color}; box-shadow:0 0 12px ${color}; animation-duration:${dur}s;"></div>`;
  }

  cosmos.innerHTML = content;
  document.body.appendChild(cosmos);
}

function runSupernovaEnding(state: GameState): void {
  const world = getEl('game-world');
  world.classList.add('theme-supernova');

  const sunEl = document.querySelector<HTMLElement>('.sun');
  if (sunEl) sunEl.style.opacity = '0';

  const banner = getEl('finale-banner');
  banner.textContent = '☀️ ¡EL SOL SE CONVIERTE EN SUPERNOVA! 🔥';
  speak(state, 'Vaya, el sol se convierte en Supernova');

  // Sol rojo incandescente gigante en la esquina superior derecha
  const props = getEl('finale-props');
  props.innerHTML = `
        <div id="supernova-sun" style="position:absolute; top:2vh; right:3vw; width:22vh; height:22vh; border-radius:50%; background:radial-gradient(circle, #fef08a 10%, #fb923c 40%, #dc2626 75%, #7f1d1d 100%); box-shadow: 0 0 65px 22px rgba(239, 68, 68, 0.9); animation: supernovaPulse 0.8s infinite ease-in-out; transition: transform 0.8s ease, box-shadow 0.8s ease;"></div>
    `;

  // Sale el conductor con su manguera
  scheduleFinaleStep(state, 900, () => {
    getEl('driver-svg-container').style.visibility = 'hidden';
    const hero = getEl('hero-fighter');
    hero.style.left = '53vw';
    hero.style.width = '18vw';
    hero.style.maxWidth = '235px';
    hero.innerHTML = getHeroActionSVG('hose');
  });

  // El sol lanza 4 bolas de fuego y el conductor las apaga todas con su manguera
  const fireTargets = [
    { x: 69, y: 42 },
    { x: 76, y: 52 },
    { x: 66, y: 56 },
    { x: 80, y: 44 },
  ];

  fireTargets.forEach((target, idx) => {
    const startDelay = 1600 + idx * 1050;

    scheduleFinaleStep(state, startDelay, () => {
      const fxLayer = getEl('fx-layer');
      const fireball = document.createElement('div');
      fireball.id = `fireball-${idx}`;
      fireball.textContent = '🔥';
      fireball.style.cssText = `
                position:absolute; left:86vw; top:14vh;
                font-size:clamp(2.4rem, 6vh, 4rem);
                filter: drop-shadow(0 0 14px #f97316);
                transition: left 0.45s ease-out, top 0.45s ease-out, transform 0.25s ease, opacity 0.25s ease;
                z-index:28;
            `;
      fxLayer.appendChild(fireball);
      requestAnimationFrame(() => {
        fireball.style.left = `${target.x}vw`;
        fireball.style.top = `${target.y}vh`;
      });
    });

    scheduleFinaleStep(state, startDelay + 480, () => {
      playSound(state, 'water');
      fireAngledBeam(64, 72, target.x + 2, target.y + 4, '#38bdf8', 14, 380);
      spawnSteamPuff(target.x, target.y);
      showComicImpact(target.x - 2, 100 - target.y, '¡PSSH! 💧', '#38bdf8');
      const fb = document.getElementById(`fireball-${idx}`);
      if (fb) {
        fb.style.transform = 'scale(0.1)';
        fb.style.opacity = '0';
        window.setTimeout(() => fb.remove(), 300);
      }
    });
  });

  // Tras apagar todas las bolas de fuego: "¡Genial, ahora estamos a salvo... OH, NO, el sol va a explotar!"
  scheduleFinaleStep(state, 6150, () => {
    banner.textContent = '😱 ¡OH, NO! ¡EL SOL VA A EXPLOTAR! ☀️';
    speak(
      state,
      'Genial, ahora estamos a salvo... OH, NO, el sol va a explotar'
    );
    const snSun = document.getElementById('supernova-sun');
    if (snSun) {
      snSun.style.animation = 'sunCriticalShake 0.16s infinite';
      snSun.style.background =
        'radial-gradient(circle, #ffffff 25%, #fef08a 55%, #ef4444 88%)';
      snSun.style.boxShadow = '0 0 110px 55px rgba(255, 255, 255, 0.95)';
    }
  });

  // Explosión solar + resplandor blanco cegador
  scheduleFinaleStep(state, 9600, () => {
    playSound(state, 'explosion');
    triggerScreenQuake();

    const flash = document.createElement('div');
    flash.id = 'white-flash-overlay';
    flash.className = 'white-flash-overlay';
    document.body.appendChild(flash);

    requestAnimationFrame(() => {
      flash.style.opacity = '1';
    });

    // Cuando el blanco cubre la pantalla, colocar el cosmos debajo y desvanecer el blanco
    scheduleFinaleStep(state, 550, () => {
      showCosmosOverlay();
      flash.style.transition = 'opacity 0.9s ease-out';
      flash.style.opacity = '0';
      window.setTimeout(() => flash.remove(), 950);
    });
  });

  // Durante 5 segundos exactos solo se ve cosmos, estrellas y polvo de planeta (10150ms -> 15150ms)
  scheduleFinaleStep(state, 15200, () => {
    playSound(state, 'victory');
    finishFinaleToWinScreen(
      state,
      '¡Supernova Cósmica! 🌌',
      '¡Increíble! Has completado los <strong>20 pasajeros</strong>, el conductor apagó las bolas de fuego y viajaste entre estrellas y polvo de planeta.'
    );
  });
}

/* ==================== FINAL 6 (NUEVA 3): TROL GIGANTE + TANQUE ==================== */
function runGiantTrollEnding(
  state: GameState,
  launchConfetti: (amount?: number) => void
): void {
  const banner = getEl('finale-banner');
  banner.textContent = '👹 ¡CARAMBA, UN TROL GIGANTE! 💥';
  speak(state, 'Caramba, un trol gigante');

  const enemies = getEl('enemies-container');
  enemies.innerHTML = `
        <div id="giant-troll" style="position:absolute; bottom:13dvh; left:104vw; width:24vw; max-width:320px; min-width:170px; height:46dvh; max-height:410px; z-index:26; transition: left 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); transform-origin: bottom center;">
            ${getEnemySVG('troll')}
        </div>
    `;

  // 3 pasos pesados del trol gigante haciendo temblar la pantalla con cada pisada
  const stompPositions = [88, 79, 71];
  stompPositions.forEach((posVw, idx) => {
    scheduleFinaleStep(state, 550 + idx * 950, () => {
      const troll = document.getElementById('giant-troll');
      if (troll) {
        troll.style.left = `${posVw}vw`;
        troll.style.transform = idx % 2 === 0 ? 'rotate(-3deg)' : 'rotate(3deg)';
      }
      playSound(state, 'stomp');
      triggerScreenQuake();
      showComicImpact(posVw + 2, 12, '¡BUM!', '#f97316');
    });
  });

  // Sale el conductor en su tanque y habla la voz
  scheduleFinaleStep(state, 3550, () => {
    getEl('driver-svg-container').style.visibility = 'hidden';
    const hero = getEl('hero-fighter');
    hero.style.left = '34vw';
    hero.style.width = '24vw';
    hero.style.maxWidth = '330px';
    hero.style.height = '26vh';
    hero.style.maxHeight = '235px';
    hero.style.transition = 'left 0.95s ease-out, transform 0.2s ease';
    hero.innerHTML = getHeroActionSVG('tank');

    banner.textContent = '🪖 ¡EL CONDUCTOR SACA SU TANQUE! 💥';
    speak(
      state,
      'Fantástico, el conductor tiene un tanque y le da su merecido'
    );

    requestAnimationFrame(() => {
      hero.style.left = '45vw';
    });
  });

  // Disparo del cañón del tanque contra el trol gigante
  scheduleFinaleStep(state, 4850, () => {
    const hero = getEl('hero-fighter');
    hero.style.transform = 'translateX(-12px)';
    window.setTimeout(() => {
      hero.style.transform = 'translateX(0)';
    }, 220);

    playSound(state, 'cannon');
    const fxLayer = getEl('fx-layer');
    const shell = document.createElement('div');
    shell.style.cssText = `
            position:absolute; left:65vw; bottom:26dvh;
            width:32px; height:18px; border-radius:999px;
            background:linear-gradient(90deg, #facc15, #ef4444);
            border:3px solid #0f172a;
            box-shadow: 0 0 18px #f97316;
            transition: left 0.38s linear;
            z-index:29;
        `;
    fxLayer.appendChild(shell);
    requestAnimationFrame(() => {
      shell.style.left = '75vw';
    });
    window.setTimeout(() => shell.remove(), 420);
  });

  // Impacto y derribo del trol gigante
  scheduleFinaleStep(state, 5260, () => {
    playSound(state, 'explosion');
    triggerScreenQuake();
    spawnExplosionBurst(79, 64);
    showComicImpact(74, 34, '¡BOOM! 💥', '#facc15');

    const troll = document.getElementById('giant-troll');
    if (troll) {
      troll.style.transformOrigin = 'bottom right';
      troll.style.transform = 'translate(35px, 28px) rotate(88deg)';
    }
  });

  // Segundo golpe en el suelo cuando cae tumbado + celebración
  scheduleFinaleStep(state, 6100, () => {
    playSound(state, 'stomp');
    triggerScreenQuake();
    showComicImpact(78, 18, '💫 ¡PLAF!', '#38bdf8');
    banner.textContent = '🎉 ¡EL TROL GIGANTE HA CAÍDO! 🪖';
    launchConfetti(95);
    playSound(state, 'victory');
  });

  scheduleFinaleStep(state, 9200, () => {
    finishFinaleToWinScreen(
      state,
      '¡Trol Gigante Derrotado! 🪖',
      '¡Bravo! Has reunido los <strong>20 pasajeros</strong> y el conductor ha tumbado al trol gigante con su tanque.'
    );
  });
}

/* ==================== FINAL ESPECIAL POR 4 ERRORES: HULK ==================== */
export function triggerHulkEnding(state: GameState): void {
  state.phase = 'VICTORY';
  getEl('driving-status-pill').style.display = 'none';
  getEl('math-problem-card').classList.remove('visible');
  getEl('answers-bar').classList.remove('visible');
  getEl('bus-door').classList.add('open');

  getEl('finale-stage').classList.add('active');

  const banner = getEl('finale-banner');
  banner.textContent = '😡 ¡EL CONDUCTOR SE HA ENFADADO MUCHO! 💚';
  playSound(state, 'roar');
  speak(state, '¡Cuatro fallos! ¡El conductor se ha enfadado muchísimo!');

  getEl('driver-svg-container').style.visibility = 'hidden';
  const hero = getEl('hero-fighter');
  hero.style.left = '54vw';
  hero.style.width = '20vw';
  hero.style.maxWidth = '270px';
  hero.style.height = '34vh';
  hero.style.maxHeight = '310px';
  hero.style.animation = 'hulkGrow 0.8s ease-out forwards';
  hero.innerHTML = getHeroActionSVG('hulk');

  scheduleFinaleStep(state, 1600, () => {
    hero.style.animation = 'none';
    hero.style.left = '48vw';
    hero.style.transform = 'scaleX(-1) scale(1.18) rotate(8deg)';
    playSound(state, 'smash');
    showComicImpact(42, 26, '¡CRASH! 💥', '#22c55e');

    const busWrapper = getEl('bus-wrapper');
    busWrapper.style.animation = 'busSmashBreak 0.9s ease-out forwards';
    spawnBusDebris();
  });

  scheduleFinaleStep(state, 3000, () => {
    hero.style.transform = 'scaleX(1) scale(1.15)';
    hero.style.transition = 'left 2.6s linear';
    hero.style.left = '112vw';
    banner.textContent = '😤 ¡SE HA IDO ENFADADO Y HA ROTO EL AUTOBÚS!';
    speak(
      state,
      '¡Ha roto el autobús de un puñetazo y se ha marchado enfadado!'
    );
  });

  scheduleFinaleStep(state, 6000, () => {
    finishFinaleToWinScreen(
      state,
      '¡Oh no! ¡Autobús Roto! 💥',
      'Has pulsado <strong>4 botones incorrectos</strong> y el conductor se ha puesto verde, ha roto el autobús de un puñetazo y se ha ido enfadado. ¡Inténtalo de nuevo!'
    );
  });
}

/* ==================== DISPATCHER DE FINALES ==================== */
export function triggerEndingByType(
  state: GameState,
  ending: EndingType,
  launchConfetti: (amount?: number) => void
): void {
  state.phase = 'VICTORY';
  getEl('driving-status-pill').style.display = 'none';
  getEl('math-problem-card').classList.remove('visible');
  getEl('answers-bar').classList.remove('visible');
  getEl('bus-door').classList.add('open');

  document
    .querySelectorAll('.passenger-window')
    .forEach((w) => w.classList.add('cheering'));

  getEl('finale-stage').classList.add('active');

  switch (ending) {
    case 'ALIEN':
      runAlienEnding(state, launchConfetti);
      break;
    case 'NINJA':
      runNinjaEnding(state, launchConfetti);
      break;
    case 'ZOMBIE':
      runZombieEnding(state, launchConfetti);
      break;
    case 'MARTIAN_UFO':
      runMartianUfoEnding(state, launchConfetti);
      break;
    case 'SUPERNOVA':
      runSupernovaEnding(state);
      break;
    case 'GIANT_TROLL':
      runGiantTrollEnding(state, launchConfetti);
      break;
  }
}

export function triggerRandomEnding(
  state: GameState,
  launchConfetti: (amount?: number) => void
): void {
  const { chosen, nextSeen } = pickNextEnding(state.seenEndings);
  state.seenEndings = nextSeen;
  triggerEndingByType(state, chosen, launchConfetti);
}
