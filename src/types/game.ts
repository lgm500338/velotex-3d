export type Language = 'ko' | 'en' | 'es';

/** Order the language button cycles through. */
export const LANGUAGE_ORDER: Language[] = ['ko', 'en', 'es'];

export const LANGUAGE_BUTTON_LABEL: Record<Language, string> = { ko: '한국어', en: 'EN', es: 'ES' };

export function nextLanguage(lang: Language): Language {
  return LANGUAGE_ORDER[(LANGUAGE_ORDER.indexOf(lang) + 1) % LANGUAGE_ORDER.length];
}

/** Pick the Korean / English / Spanish field of a data entry (Spanish falls back to English). */
export function localName(lang: Language, item: { nameKo: string; nameEn: string; nameEs?: string }): string {
  if (lang === 'ko') return item.nameKo;
  if (lang === 'es') return item.nameEs ?? item.nameEn;
  return item.nameEn;
}


/** 'tunnel' = original bright patterned tracks, 'nature' = real-photo backgrounds that keep changing. */
export type SceneryMode = 'tunnel' | 'nature';

export type GamePhase = 'menu' | 'countdown' | 'racing' | 'paused' | 'finished';

export type TrackThemeId =
  | 'cyber_tunnel'
  | 'neon_grid'
  | 'forest_canopy'
  | 'timber_valley'
  | 'sunset_gp';

export interface CarLivery {
  id: string;
  nameKo: string;
  nameEn: string;
  nameEs?: string;
  primaryHex: number;
  accentHex: number;
  cssColor: string;
  cssAccent: string;
}

export interface RaceConfig {
  id: number;
  theme: TrackThemeId;
  nameKo: string;
  nameEn: string;
  nameEs?: string;
  subtitleKo: string;
  subtitleEn: string;
  lengthMeters: number;
  roadWidth: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  topSpeedKmh: number;
  rivalBaseSpeedKmh: number;
  obstacleFrequency: number;
  tunnelCoverage: number;
  curveIntensity: number;
  hillIntensity: number;
  accentHex: string;
  skyTopHex: number;
  skyBottomHex: number;
  fogHex: number;
  fogDensity: number;
}

export interface RivalScreenMarker {
  id: string;
  rank: number;
  name: string;
  color: string;
  screenX: number;
  screenY: number;
  distanceMeters: number;
  visible: boolean;
}

export interface RacerStanding {
  id: string;
  name: string;
  isPlayer: boolean;
  rank: number;
  color: string;
  progress: number;
  finishTimeSec: number | null;
  speedKmh: number;
}

export interface CalloutEvent {
  id: number;
  type: 'draft' | 'nearmiss' | 'nitro' | 'boostpad' | 'impact' | 'overtake';
  bonusText?: string;
}

export interface HudTelemetry {
  speedKmh: number;
  rpm: number; // 0..1
  gear: number; // 1..6
  position: number; // 1..6
  totalRacers: number;
  progress: number; // 0..1
  elapsedSec: number;
  nitroCharge: number; // 0..100
  nitroChargesCount: number; // 0..3 discrete bottles like screenshot
  isNitroActive: boolean;
  isDrafting: boolean;
  isDrifting: boolean;
  isBraking: boolean;
  countdownValue: number; // 3, 2, 1, 0 (GO!)
  steerAngle: number; // -1..1
  rivalProgressList: { id: string; progress: number; color: string }[];
  rivalMarkers: RivalScreenMarker[];
  standings: RacerStanding[];
  topSpeedReached: number;
  nearMissCount: number;
}

export interface RaceRecord {
  bestRank: number;
  bestTimeSec: number;
}
