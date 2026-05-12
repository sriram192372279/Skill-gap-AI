import type { AnalysisResults } from './analyzer';
import type { ResumeSections } from './parser';

export interface UserProfile {
  resume: ResumeSections;
  roleId: string;
  analysis: AnalysisResults;
  timestamp: number;
}

const PROFILE_KEY = 'skillgap_profile';
const PROGRESS_KEY = 'skillgap_progress';

export const storage = {
  saveProfile: (profile: UserProfile) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  },
  getProfile: (): UserProfile | null => {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  },
  clearProfile: () => {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(PROGRESS_KEY);
  },
  saveProgress: (taskId: string, completed: boolean) => {
    const progress = storage.getProgress();
    if (completed) {
      progress.add(taskId);
    } else {
      progress.delete(taskId);
    }
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(progress)));
  },
  getProgress: (): Set<string> => {
    const data = localStorage.getItem(PROGRESS_KEY);
    return data ? new Set(JSON.parse(data)) : new Set();
  }
};
