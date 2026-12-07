import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectPlatform,
  getInstallGuideCopy,
  isStandaloneDisplayMode,
} from './pwaLogic';

test('detectPlatform identifies Android tablets, iPads (including desktop-mode iPadOS), and desktop', () => {
  assert.equal(
    detectPlatform(
      'Mozilla/5.0 (Linux; Android 14; SM-X710) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36',
      5
    ),
    'android'
  );
  assert.equal(
    detectPlatform(
      'Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15',
      5
    ),
    'ios'
  );
  assert.equal(
    detectPlatform(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
      5
    ),
    'ios'
  );
  assert.equal(
    detectPlatform(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0',
      0
    ),
    'desktop'
  );
});

test('isStandaloneDisplayMode returns true for standalone, fullscreen, or iOS navigator.standalone', () => {
  assert.equal(
    isStandaloneDisplayMode({
      matchesStandalone: false,
      matchesFullscreen: false,
      navigatorStandalone: false,
    }),
    false
  );
  assert.equal(
    isStandaloneDisplayMode({
      matchesStandalone: true,
      matchesFullscreen: false,
    }),
    true
  );
  assert.equal(
    isStandaloneDisplayMode({
      matchesStandalone: false,
      matchesFullscreen: true,
    }),
    true
  );
  assert.equal(
    isStandaloneDisplayMode({
      matchesStandalone: false,
      matchesFullscreen: false,
      navigatorStandalone: true,
    }),
    true
  );
});

test('getInstallGuideCopy returns tailored Spanish instructions per platform', () => {
  const androidGuide = getInstallGuideCopy('android');
  assert.match(androidGuide.title, /Android/i);
  assert.ok(androidGuide.steps.length >= 3);

  const iosGuide = getInstallGuideCopy('ios');
  assert.match(iosGuide.title, /iPad/i);
  assert.ok(iosGuide.steps.length >= 2);

  const desktopGuide = getInstallGuideCopy('desktop');
  assert.ok(desktopGuide.steps.length >= 2);
});
