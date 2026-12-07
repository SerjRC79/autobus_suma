export type InstallPlatform = 'android' | 'ios' | 'desktop';

export interface InstallGuideCopy {
  title: string;
  steps: string[];
}

export function detectPlatform(
  userAgent: string,
  maxTouchPoints = 0
): InstallPlatform {
  const ua = userAgent.toLowerCase();
  if (/android/.test(ua)) {
    return 'android';
  }
  const isIOS =
    /iphone|ipad|ipod/.test(ua) ||
    (ua.includes('macintosh') && maxTouchPoints > 1);
  if (isIOS) {
    return 'ios';
  }
  return 'desktop';
}

export function isStandaloneDisplayMode(options: {
  matchesStandalone: boolean;
  matchesFullscreen: boolean;
  navigatorStandalone?: boolean;
}): boolean {
  return (
    options.matchesStandalone ||
    options.matchesFullscreen ||
    options.navigatorStandalone === true
  );
}

export function getInstallGuideCopy(
  platform: InstallPlatform
): InstallGuideCopy {
  if (platform === 'android') {
    return {
      title: 'Instalar en tablet Android',
      steps: [
        'Abre este enlace en Google Chrome (si estás dentro de otra app, elige "Abrir en Chrome").',
        'Pulsa el botón de menú de los tres puntos (⋮) arriba a la derecha.',
        'Toca "Instalar aplicación" o "Añadir a la pantalla de inicio".',
        'Ábrelo desde el nuevo icono para jugar a pantalla completa y sin conexión.',
      ],
    };
  }

  if (platform === 'ios') {
    return {
      title: 'Instalar en iPad o iPhone',
      steps: [
        'Pulsa el botón Compartir en la barra superior del navegador.',
        'Desliza hacia abajo y toca "Añadir a pantalla de inicio".',
        'Pulsa "Añadir" para abrir el juego a pantalla completa como una app.',
      ],
    };
  }

  return {
    title: 'Instalar como aplicación',
    steps: [
      'Pulsa el icono de instalación en la barra de direcciones de Chrome o Edge.',
      'Confirma en "Instalar" para abrir El Autobús de las Sumas en su propia ventana.',
    ],
  };
}
