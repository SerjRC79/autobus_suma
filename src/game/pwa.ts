import { registerSW } from 'virtual:pwa-register';
import {
  detectPlatform,
  getInstallGuideCopy,
  isStandaloneDisplayMode,
} from './pwaLogic';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

type NavigatorWithStandalone = Navigator & {
  standalone?: boolean;
};

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let installed = false;

function checkIsInstalled(): boolean {
  return isStandaloneDisplayMode({
    matchesStandalone: window.matchMedia('(display-mode: standalone)').matches,
    matchesFullscreen: window.matchMedia('(display-mode: fullscreen)').matches,
    navigatorStandalone: (window.navigator as NavigatorWithStandalone)
      .standalone,
  });
}

function updateInstallButtons(): void {
  const startInstallBtn = document.getElementById('btn-install-start');
  const hudInstallBtn = document.getElementById('btn-install-app');

  if (installed) {
    if (startInstallBtn) startInstallBtn.style.display = 'none';
    if (hudInstallBtn) hudInstallBtn.style.display = 'none';
    return;
  }

  if (startInstallBtn) {
    startInstallBtn.style.display = 'inline-flex';
    startInstallBtn.textContent = deferredPrompt
      ? '📲 Instalar como app'
      : '📲 Instalar en pantalla completa';
  }

  if (hudInstallBtn) {
    hudInstallBtn.style.display = 'flex';
  }
}

function openInstallGuide(): void {
  const modal = document.getElementById('install-guide-modal');
  const titleEl = document.getElementById('install-guide-title');
  const stepsEl = document.getElementById('install-guide-steps');
  if (!modal || !titleEl || !stepsEl) return;

  const platform = detectPlatform(
    window.navigator.userAgent,
    window.navigator.maxTouchPoints || 0
  );
  const guide = getInstallGuideCopy(platform);

  titleEl.textContent = guide.title;
  stepsEl.innerHTML = '';
  guide.steps.forEach((step) => {
    const li = document.createElement('li');
    li.textContent = step;
    stepsEl.appendChild(li);
  });

  modal.style.display = 'flex';
}

function closeInstallGuide(): void {
  const modal = document.getElementById('install-guide-modal');
  if (modal) modal.style.display = 'none';
}

async function handleInstallClick(): Promise<void> {
  if (deferredPrompt) {
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      installed = true;
      deferredPrompt = null;
      updateInstallButtons();
    }
    return;
  }

  openInstallGuide();
}

function updateOfflineIndicator(): void {
  const banner = document.getElementById('offline-banner');
  if (!banner) return;
  banner.style.display = window.navigator.onLine ? 'none' : 'flex';
}

function setupFullscreenButton(): void {
  const fsBtn = document.getElementById('btn-fullscreen');
  if (!fsBtn) return;

  const canFullscreen =
    typeof document.documentElement.requestFullscreen === 'function' &&
    document.fullscreenEnabled !== false;

  if (!canFullscreen || installed) {
    fsBtn.style.display = 'none';
    return;
  }

  const syncIcon = () => {
    const isFs = Boolean(document.fullscreenElement);
    fsBtn.textContent = isFs ? '🗗' : '⛶';
    fsBtn.setAttribute(
      'aria-label',
      isFs ? 'Salir de pantalla completa' : 'Pantalla completa'
    );
    fsBtn.setAttribute(
      'title',
      isFs ? 'Salir de pantalla completa' : 'Pantalla completa'
    );
  };

  fsBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen().catch(() => {
        // Ignorar si el navegador bloquea pantalla completa en iframe
      });
    } else {
      void document.exitFullscreen().catch(() => {});
    }
  });

  document.addEventListener('fullscreenchange', syncIcon);
  syncIcon();
}

export function initPWA(): void {
  registerSW({ immediate: true });

  installed = checkIsInstalled();
  updateInstallButtons();
  updateOfflineIndicator();
  setupFullscreenButton();

  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    updateInstallButtons();
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    deferredPrompt = null;
    closeInstallGuide();
    updateInstallButtons();
  });

  window.addEventListener('online', updateOfflineIndicator);
  window.addEventListener('offline', updateOfflineIndicator);

  document
    .getElementById('btn-install-start')
    ?.addEventListener('click', () => {
      void handleInstallClick();
    });

  document.getElementById('btn-install-app')?.addEventListener('click', () => {
    void handleInstallClick();
  });

  document
    .getElementById('btn-close-install-guide')
    ?.addEventListener('click', closeInstallGuide);

  document
    .getElementById('install-guide-modal')
    ?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        closeInstallGuide();
      }
    });
}
