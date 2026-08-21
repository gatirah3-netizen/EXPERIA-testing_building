export type Theme = 'dark' | 'light';

export interface User {
  id: string;
  username: string;
  avatar: string;
  level: number;
  xp: number;
  expBalance: number;
  ageRange: string;
  isGuest: boolean;
  followers: number;
  following: number;
  createdCount: number;
  playedCount: number;
  challenges: number;
  wins: number;
  reactions: number;
  completedExperienceIds: string[];
  savedExperienceIds: string[];
  createdExperienceIds: string[];
  badges: string[];
  activity: string[];
}

export interface ExperienceQuestion {
  id: string;
  prompt: string;
  options: string[];
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  duration: string;
  creator: string;
  questions: ExperienceQuestion[];
  popularity: number;
  createdAt: string;
  isTrending: boolean;
  isFeatured: boolean;
}

export interface ExperienceResult {
  title: string;
  score: number;
  description: string;
  strengths: string[];
  statistic: string;
}

export interface Challenge {
  id: string;
  experienceId: string;
  friendName: string;
  score: number;
  status: 'pending' | 'sent';
}

export interface GeneratedExperience {
  id: string;
  title: string;
  description: string;
  category: string;
  audience: string;
  duration: string;
  difficulty: string;
  questions: ExperienceQuestion[];
  rules: string[];
  resultSystem: string;
  enhancement: string;
  published: boolean;
}

export interface ExperiaPersistedState {
  user: User;
  theme: Theme;
  createdExperiences: GeneratedExperience[];
  challenges: Challenge[];
}