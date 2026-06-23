// src/navigation/RootNavigator.js
import { useAuth } from '../contexts/AuthContext';
import SplashScreen from '../screens/SplashScreen';
import AuthStack from './AuthStack';
import AppTabs from './AppTabs';

export default function RootNavigator() {
  const { user, loading } = useAuth();
  console.log('Splash:', typeof SplashScreen, '| AuthStack:', typeof AuthStack, '| AppTabs:', typeof AppTabs);
  if (loading) return <SplashScreen />;
  return user ? <AppTabs /> : <AuthStack />;
}