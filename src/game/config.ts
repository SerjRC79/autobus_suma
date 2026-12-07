export const MAX_PASSENGERS = 20;
export const DRIVE_DURATION_MS = 5000;
export const MAX_WRONG_ANSWERS = 4;

export type GamePhase =
  | 'START'
  | 'DRIVING'
  | 'STOPPING'
  | 'QUESTION'
  | 'BOARDING'
  | 'VICTORY';

export type DriverMood = 'driving' | 'celebrating' | 'impatient';
export type EndingType =
  | 'ALIEN'
  | 'NINJA'
  | 'ZOMBIE'
  | 'MARTIAN_UFO'
  | 'SUPERNOVA'
  | 'GIANT_TROLL';
export type HeroActionMode =
  | 'laser'
  | 'karate'
  | 'chainsaw'
  | 'hulk'
  | 'bazooka'
  | 'hose'
  | 'tank';
export type EnemyType = 'alien' | 'ninja' | 'zombie' | 'troll';

export type SoundType =
  | 'horn'
  | 'pop'
  | 'success'
  | 'wrong'
  | 'victory'
  | 'ufo'
  | 'laser'
  | 'karate'
  | 'chainsaw'
  | 'roar'
  | 'smash'
  | 'rocket'
  | 'explosion'
  | 'water'
  | 'stomp'
  | 'cannon';

export interface PassengerPalette {
  hair: string;
  shirt: string;
  skin: string;
  style: 'pigtails' | 'spiky' | 'curly' | 'bob' | 'cap' | 'ponytail' | 'glasses';
}

export const ALL_ENDINGS: readonly EndingType[] = [
  'ALIEN',
  'NINJA',
  'ZOMBIE',
  'MARTIAN_UFO',
  'SUPERNOVA',
  'GIANT_TROLL',
];

export const PASSENGER_PALETTES: readonly PassengerPalette[] = [
  { hair: '#3b2316', shirt: '#ef4444', skin: '#f5c6a5', style: 'pigtails' },
  { hair: '#facc15', shirt: '#3b82f6', skin: '#fde68a', style: 'spiky' },
  { hair: '#1e293b', shirt: '#22c55e', skin: '#d97706', style: 'curly' },
  { hair: '#9a3412', shirt: '#a855f7', skin: '#f5c6a5', style: 'bob' },
  { hair: '#0f172a', shirt: '#f97316', skin: '#8d5524', style: 'cap' },
  { hair: '#78350f', shirt: '#ec4899', skin: '#fde68a', style: 'ponytail' },
  { hair: '#475569', shirt: '#14b8a6', skin: '#f5c6a5', style: 'glasses' },
  { hair: '#b45309', shirt: '#eab308', skin: '#c68642', style: 'spiky' },
];

export interface GameState {
  phase: GamePhase;
  passengersInBus: number;
  passengerAvatars: number[];
  waitingAtStop: number;
  correctAnswer: number;
  soundEnabled: boolean;
  lastSpokenText: string;
  driverMood: DriverMood;
  scrollDistance: number;
  busSpeed: number;
  targetSpeed: number;
  stopWorldX: number | null;
  lastFrameTime: number;
  driveTimer: number | null;
  seenEndings: EndingType[];
  finaleTimers: number[];
  spookyMusicInterval: number | null;
  wrongAnswersCount: number;
}

export function createInitialState(): GameState {
  return {
    phase: 'START',
    passengersInBus: 1,
    passengerAvatars: [],
    waitingAtStop: 0,
    correctAnswer: 0,
    soundEnabled: true,
    lastSpokenText: '',
    driverMood: 'driving',
    scrollDistance: 0,
    busSpeed: 0,
    targetSpeed: 0,
    stopWorldX: null,
    lastFrameTime: 0,
    driveTimer: null,
    seenEndings: [],
    finaleTimers: [],
    spookyMusicInterval: null,
    wrongAnswersCount: 0,
  };
}
