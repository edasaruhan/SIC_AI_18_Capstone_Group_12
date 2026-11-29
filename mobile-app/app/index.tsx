import { Redirect } from 'expo-router';
import { useApp } from '@/state/AppState';

export default function Entry() {
  const app = useApp();
  return <Redirect href={app.onboardingComplete ? '/(tabs)' : '/welcome'} />;
}
