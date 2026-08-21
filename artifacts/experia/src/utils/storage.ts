import type { ExperiaPersistedState, Theme, User } from '@/types/experia';

const STORAGE_KEY = 'experia-part-2';
const THEME_KEY = 'experia-theme';

export const defaultUser: User = {
  id: 'guest-rae',
  username: 'Rae K.',
  avatar: 'RK',
  level: 4,
  xp: 1270,
  expBalance: 1250,
  ageRange: 'Adult',
  isGuest: true,
  followers: 18,
  following: 32,
  createdCount: 0,
  playedCount: 0,
  challenges: 0,
  wins: 0,
  reactions: 12,
  completedExperienceIds: [],
  savedExperienceIds: ['one-minute-museum'],
  createdExperienceIds: [],
  badges: ['First Spark', 'Field Notes', 'Curious Mind'],
  activity: ['Joined EXPERIA and opened the field.'],
};

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function readAppState(): ExperiaPersistedState {
  if (!canUseStorage()) return { user: defaultUser, theme: 'dark', createdExperiences: [], challenges: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: defaultUser, theme: (window.localStorage.getItem(THEME_KEY) as Theme | null) ?? 'dark', createdExperiences: [], challenges: [] };
    const parsed = JSON.parse(raw) as Partial<ExperiaPersistedState>;
    return {
      user: { ...defaultUser, ...parsed.user },
      theme: parsed.theme ?? (window.localStorage.getItem(THEME_KEY) as Theme | null) ?? 'dark',
      createdExperiences: parsed.createdExperiences ?? [],
      challenges: parsed.challenges ?? [],
    };
  } catch {
    return { user: defaultUser, theme: 'dark', createdExperiences: [], challenges: [] };
  }
}

export function writeAppState(state: ExperiaPersistedState) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function saveTheme(theme: Theme) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(THEME_KEY, theme);
}