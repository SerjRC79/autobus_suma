import {
  ALL_ENDINGS,
  MAX_PASSENGERS,
  MAX_WRONG_ANSWERS,
  type EndingType,
} from './config';

/**
 * Calcula cuántas personas esperan en la siguiente parada sin superar MAX_PASSENGERS.
 */
export function calculateStopPassengers(
  passengersInBus: number,
  maxPassengers = MAX_PASSENGERS,
  randomFn: () => number = Math.random
): number {
  const remainingCapacity = Math.max(0, maxPassengers - passengersInBus);
  if (remainingCapacity === 0) return 0;

  const maxAdd = Math.min(6, remainingCapacity);
  const minAdd = 1;

  return Math.floor(randomFn() * (maxAdd - minAdd + 1)) + minAdd;
}

/**
 * Genera 3 opciones distintas (una correcta y dos cercanas entre 2 y MAX_PASSENGERS).
 */
export function generateAnswerOptions(
  correct: number,
  maxPassengers = MAX_PASSENGERS,
  randomFn: () => number = Math.random
): number[] {
  const set = new Set<number>([correct]);
  const offsets = [-2, -1, 1, 2, 3, -3, 4];

  while (set.size < 3) {
    const randomOffset = offsets[Math.floor(randomFn() * offsets.length)];
    const candidate = correct + randomOffset;
    if (candidate >= 2 && candidate <= maxPassengers && candidate !== correct) {
      set.add(candidate);
    }
  }

  const arr = Array.from(set);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Elige un final al azar sin repetir hasta agotar los 3 finales disponibles.
 */
export function pickNextEnding(
  seenEndings: readonly EndingType[],
  randomFn: () => number = Math.random
): { chosen: EndingType; nextSeen: EndingType[] } {
  let baseSeen = [...seenEndings];
  let available = ALL_ENDINGS.filter((e) => !baseSeen.includes(e));
  if (available.length === 0) {
    baseSeen = [];
    available = [...ALL_ENDINGS];
  }
  const chosen = available[Math.floor(randomFn() * available.length)];
  return {
    chosen,
    nextSeen: [...baseSeen, chosen],
  };
}

export function shouldTriggerHulkEnding(wrongAnswersCount: number): boolean {
  return wrongAnswersCount >= MAX_WRONG_ANSWERS;
}

export function getDrivingPhrase(passengersInBus: number): string {
  return passengersInBus === 1
    ? 'Hay 1 persona en el autobús'
    : `Hay ${passengersInBus} personas en el autobús`;
}

export function getStopQuestionPhrase(
  passengersInBus: number,
  waitingAtStop: number
): string {
  const personasParadaTexto =
    waitingAtStop === 1
      ? 'espera 1 persona'
      : `esperan ${waitingAtStop} personas`;

  return `En la parada ${personasParadaTexto}. ¿Cuánto es ${passengersInBus} más ${waitingAtStop}?`;
}

export function getSuccessPhrase(a: number, b: number, total: number): string {
  return `¡Muy bien! ${a} más ${b} son ${total}.`;
}
