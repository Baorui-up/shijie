import { useState, useEffect } from 'react';
import { UserProfile, Appointment, AppState } from '../types';

export function useAppStore() {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('elderly_service_app_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.profile) {
          // Migration: Ensure preferences exist for legacy profiles
          if (!parsed.profile.preferences) {
            parsed.profile.preferences = {
              fontSize: 1,
              voiceEnabled: false,
              highContrast: false
            };
          }
          // Migration: Move legacy "优先科室:" tags from health tags into frequentDepts
          const rawTags: string[] = Array.isArray(parsed.profile.tags) ? parsed.profile.tags : [];
          const legacyPriorityDepts = rawTags.filter((t) => t.startsWith('优先科室:'));
          if (legacyPriorityDepts.length > 0) {
            const cleanedTags = rawTags.filter((t) => !t.startsWith('优先科室:'));
            const existingFrequent: string[] = Array.isArray(parsed.profile.frequentDepts)
              ? parsed.profile.frequentDepts
              : [];
            const mergedFrequent = Array.from(new Set([...existingFrequent, ...legacyPriorityDepts]));
            parsed.profile.tags = cleanedTags;
            parsed.profile.frequentDepts = mergedFrequent;
          }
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
      const existingFrequent = prev.profile?.frequentDepts || [];
      const newDeptLabel = `优先科室: ${appointment.department}`;
      const alreadyRecorded = existingFrequent.some(
        (d) => d === newDeptLabel || d === appointment.department
      );
      const updatedFrequentDepts = alreadyRecorded
        ? existingFrequent
        : [newDeptLabel, ...existingFrequent];

      return {
        ...prev,
        history: newHistory,
        profile: prev.profile
          ? { ...prev.profile, frequentDepts: updatedFrequentDepts }
          : null,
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
