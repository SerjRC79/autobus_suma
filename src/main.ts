import './styles/game.css';
import { initGame } from './game/engine';
import { initPWA } from './game/pwa';

function bootstrap(): void {
  initGame();
  initPWA();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
