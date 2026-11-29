import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

type Mode = 'demo' | 'real';
export type AppState = {
  mode: Mode;
  onboardingComplete: boolean;
  protectionEnabled: boolean;
  usageAccessGranted: boolean;
  vpnAuthorized: boolean;
  notificationsGranted: boolean;
  socialGoalMinutes: number;
  nightStart: string;
  nightEnd: string;
  interventionMode: 'progressive' | 'warnings' | 'strong';
  setMode: (mode: Mode) => void;
  setOnboardingComplete: (value: boolean) => void;
  setProtectionEnabled: (value: boolean) => void;
  setPermission: (permission: 'usageAccessGranted' | 'vpnAuthorized' | 'notificationsGranted', value: boolean) => void;
  setSocialGoalMinutes: (value: number) => void;
  setNightWindow: (start: string, end: string) => void;
  setInterventionMode: (value: AppState['interventionMode']) => void;
  resetAll: () => Promise<void>;
};

const Context = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>('demo');
  const [onboardingComplete, setOnboardingCompleteState] = useState(false);
  const [protectionEnabled, setProtectionEnabledState] = useState(true);
  const [usageAccessGranted, setUsageAccessGranted] = useState(false);
  const [vpnAuthorized, setVpnAuthorized] = useState(false);
  const [notificationsGranted, setNotificationsGranted] = useState(false);
  const [socialGoalMinutes, setSocialGoalMinutesState] = useState(120);
  const [nightStart, setNightStart] = useState('23:00');
  const [nightEnd, setNightEnd] = useState('07:00');
  const [interventionMode, setInterventionModeState] = useState<AppState['interventionMode']>('progressive');

  useEffect(() => {
    void (async () => {
      const keys = ['mode', 'onboardingComplete', 'protectionEnabled', 'socialGoalMinutes', 'nightStart', 'nightEnd', 'interventionMode'];
      const values = await AsyncStorage.getMany(keys);
      if (values.mode === 'real') setMode('real');
      if (values.onboardingComplete === 'true') setOnboardingCompleteState(true);
      if (values.protectionEnabled === 'false') setProtectionEnabledState(false);
      if (values.socialGoalMinutes) setSocialGoalMinutesState(Number(values.socialGoalMinutes));
      if (values.nightStart) setNightStart(values.nightStart);
      if (values.nightEnd) setNightEnd(values.nightEnd);
      if (values.interventionMode) setInterventionModeState(values.interventionMode as AppState['interventionMode']);
    })().catch(() => undefined);
  }, []);

  const persist = (key: string, value: string) => AsyncStorage.setItem(key, value).catch(() => undefined);
  const setOnboardingComplete = (value: boolean) => { setOnboardingCompleteState(value); void persist('onboardingComplete', String(value)); };
  const setProtectionEnabled = (value: boolean) => { setProtectionEnabledState(value); void persist('protectionEnabled', String(value)); };
  const setSocialGoalMinutes = (value: number) => { setSocialGoalMinutesState(value); void persist('socialGoalMinutes', String(value)); };
  const setNightWindow = (start: string, end: string) => { setNightStart(start); setNightEnd(end); void persist('nightStart', start); void persist('nightEnd', end); };
  const setInterventionMode = (value: AppState['interventionMode']) => { setInterventionModeState(value); void persist('interventionMode', value); };
  const setPermission = (permission: 'usageAccessGranted' | 'vpnAuthorized' | 'notificationsGranted', value: boolean) => {
    if (permission === 'usageAccessGranted') setUsageAccessGranted(value);
    if (permission === 'vpnAuthorized') setVpnAuthorized(value);
    if (permission === 'notificationsGranted') setNotificationsGranted(value);
  };
  const setDemoMode = (value: Mode) => { setMode(value); void persist('mode', value); };
  const resetAll = async () => {
    await AsyncStorage.clear();
    setOnboardingCompleteState(false);
    setProtectionEnabledState(true);
    setUsageAccessGranted(false);
    setVpnAuthorized(false);
    setNotificationsGranted(false);
  };

  return <Context.Provider value={{ mode, onboardingComplete, protectionEnabled, usageAccessGranted, vpnAuthorized, notificationsGranted, socialGoalMinutes, nightStart, nightEnd, interventionMode, setMode: setDemoMode, setOnboardingComplete, setProtectionEnabled, setPermission, setSocialGoalMinutes, setNightWindow, setInterventionMode, resetAll }}>{children}</Context.Provider>;
}

export function useApp() {
  const value = useContext(Context);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}
