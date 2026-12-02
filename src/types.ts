/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type RegionType = 'rural' | 'urban';
export type GenderType = 'male' | 'female' | 'other';
export type LivingStatusType = 'alone' | 'migrant' | 'withFamily';

export interface AccountSecuritySettings {
  phone: string;
  realNameVerified: boolean;
  medicalCardBound: boolean;
  emergencyContactName: string;
  emergencyContactPhone: string;
  biometricLogin: boolean;
  familyGuardianEnabled: boolean;
}

export interface NotificationSettings {
  appointmentReminders: boolean;
  medicationReminders: boolean;
  doctorMessages: boolean;
  reportReady: boolean;
  dailyHealthTips: boolean;
  smsFallback: boolean;
  voiceBroadcast: boolean;
  quietHoursEnabled: boolean;
  quietStart: string;
  quietEnd: string;
}

export interface UserProfile {
  age: number;
  gender: GenderType;
  region: RegionType;
  livingStatus?: LivingStatusType;
  chronicDiseases?: string[];
  allergies?: string[];
  frequentDepts?: string[];
  preferences: {
    fontSize: number; // 1 to 3 (small, medium, large)
    voiceEnabled: boolean;
    highContrast: boolean;
  };
  security?: AccountSecuritySettings;
  notifications?: NotificationSettings;
  onboarded: boolean;
  tags: string[];
}

export interface Appointment {
  id: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface AppState {
  profile: UserProfile | null;
  history: Appointment[];
}
