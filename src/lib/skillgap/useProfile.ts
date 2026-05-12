import { useState, useEffect } from 'react';
import { storage, type UserProfile } from './storage';

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = storage.getProfile();
    setProfile(saved);
    setLoading(false);
  }, []);

  const updateProfile = (newProfile: UserProfile) => {
    storage.saveProfile(newProfile);
    setProfile(newProfile);
  };

  const clearProfile = () => {
    storage.clearProfile();
    setProfile(null);
  };

  return { profile, loading, updateProfile, clearProfile };
}
