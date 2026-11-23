import { useState, useEffect } from 'react';
import { UserProfile, Appointment, AppState } from '../types';

export function useAppStore() {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('elderly_service_app_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migration: Ensure preferences exist for legacy profiles
        if (parsed.profile && !parsed.profile.preferences) {
          parsed.profile.preferences = {
            fontSize: 1,
            voiceEnabled: false,
            highContrast: false
          };
        }
        return parsed;
      } catch (e) {
        console.error('Failed to parse saved state', e);
      }
    }
    return {
      profile: null,
      history: [],
    };
  });

  useEffect(() => {
    localStorage.setItem('elderly_service_app_state', JSON.stringify(state));
  }, [state]);

  const updateProfile = (profile: UserProfile) => {
    setState((prev) => ({ ...prev, profile }));
  };

  const addAppointment = (appointment: Appointment) => {
    setState((prev) => {
      const newHistory = [appointment, ...prev.history];
      // Update tags based on history
      const departments = newHistory.map(a => a.department);
      const uniqueDepts = Array.from(new Set(departments));
      const tags = uniqueDepts.map(d => `优先科室: ${d}`);
      
      return {
        ...prev,
        history: newHistory,
        profile: prev.profile ? { ...prev.profile, tags } : null
      };
    });
  };

  const resetAll = () => {
    setState({ profile: null, history: [] });
    localStorage.removeItem('elderly_service_app_state');
  };

  const cancelAppointment = (id: string) => {
    setState((prev) => ({
      ...prev,
      history: prev.history.filter(a => a.id !== id)
    }));
  };

  const updateTags = (tags: string[]) => {
    setState((prev) => ({
      ...prev,
      profile: prev.profile ? { ...prev.profile, tags } : null
    }));
  };

  const updatePortrait = (portrait: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: prev.profile ? { ...prev.profile, ...portrait } : null
    }));
  };

  return {
    state,
    updateProfile,
    addAppointment,
    cancelAppointment,
    updateTags,
    updatePortrait,
    resetAll,
  };
}
