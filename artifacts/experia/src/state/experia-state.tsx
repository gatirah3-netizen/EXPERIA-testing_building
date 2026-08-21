import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Challenge, ExperiaPersistedState, GeneratedExperience, Theme, User } from '@/types/experia';
import { defaultUser, readAppState, saveTheme, writeAppState } from '@/utils/storage';

interface ExperiaStateValue {
  user: User;
  theme: Theme;
  createdExperiences: GeneratedExperience[];
  challenges: Challenge[];
  setTheme: (theme: Theme) => void;
  addReward: (exp: number, xp?: number, activity?: string) => void;
  completeExperience: (id: string) => void;
  toggleSaved: (id: string) => void;
  updateProfile: (username: string) => void;
  publishExperience: (experience: GeneratedExperience) => void;
  spendExp: (amount: number, success: string, insufficient: string) => string;
  addChallenge: (challenge: Challenge) => void;
}

const StateContext = createContext<ExperiaStateValue | null>(null);

export function ExperiaStateProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => readAppState(), []);
  const [user, setUser] = useState<User>(initial.user ?? defaultUser);
  const [theme, setThemeState] = useState<Theme>(initial.theme ?? 'dark');
  const [createdExperiences, setCreatedExperiences] = useState<GeneratedExperience[]>(initial.createdExperiences ?? []);
  const [challenges, setChallenges] = useState<Challenge[]>(initial.challenges ?? []);

  useEffect(() => {
    const state: ExperiaPersistedState = { user, theme, createdExperiences, challenges };
    writeAppState(state);
    saveTheme(theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [user, theme, createdExperiences, challenges]);

  const setTheme = (next: Theme) => setThemeState(next);
  const addReward = (exp: number, xp = 0, activity?: string) => setUser((current) => ({
    ...current,
    expBalance: current.expBalance + exp,
    xp: current.xp + xp,
    level: Math.max(1, Math.floor((current.xp + xp) / 350) + 1),
    activity: activity ? [activity, ...current.activity].slice(0, 12) : current.activity,
  }));
  const completeExperience = (id: string) => setUser((current) => {
    if (current.completedExperienceIds.includes(id)) return current;
    return {
      ...current,
      completedExperienceIds: [...current.completedExperienceIds, id],
      expBalance: current.expBalance + 50,
      xp: current.xp + 50,
      playedCount: current.playedCount + 1,
      activity: [`Completed ${id.replaceAll('-', ' ')} (+50 EXP).`, ...current.activity].slice(0, 12),
    };
  });
  const toggleSaved = (id: string) => setUser((current) => ({
    ...current,
    savedExperienceIds: current.savedExperienceIds.includes(id) ? current.savedExperienceIds.filter((savedId) => savedId !== id) : [...current.savedExperienceIds, id],
  }));
  const updateProfile = (username: string) => setUser((current) => ({ ...current, username, avatar: username.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'RK' }));
  const publishExperience = (experience: GeneratedExperience) => {
    setCreatedExperiences((current) => [...current.filter((item) => item.id !== experience.id), { ...experience, published: true }]);
    setUser((current) => ({
      ...current,
      expBalance: current.expBalance + 100,
      xp: current.xp + 100,
      createdCount: current.createdCount + (current.createdExperienceIds.includes(experience.id) ? 0 : 1),
      createdExperienceIds: current.createdExperienceIds.includes(experience.id) ? current.createdExperienceIds : [...current.createdExperienceIds, experience.id],
      activity: [`Published ${experience.title} (+100 EXP).`, ...current.activity].slice(0, 12),
    }));
  };
  const spendExp = (amount: number, success: string, insufficient: string) => {
    const canSpend = user.expBalance >= amount;
    if (canSpend) setUser((current) => ({ ...current, expBalance: current.expBalance - amount, activity: [`${success} (-${amount} EXP).`, ...current.activity].slice(0, 12) }));
    const message = canSpend ? success : insufficient;
    return message;
  };
  const addChallenge = (challenge: Challenge) => {
    setChallenges((current) => [...current, challenge]);
    setUser((current) => ({ ...current, challenges: current.challenges + 1 }));
  };

  return <StateContext.Provider value={{ user, theme, createdExperiences, challenges, setTheme, addReward, completeExperience, toggleSaved, updateProfile, publishExperience, spendExp, addChallenge }}>{children}</StateContext.Provider>;
}

export function useExperiaState() {
  const context = useContext(StateContext);
  if (!context) throw new Error('useExperiaState must be used within ExperiaStateProvider');
  return context;
}