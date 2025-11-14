import { theme } from '@/constants/theme';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

type ThemeMode = 'light' | 'dark' | 'auto';

export const [ThemeProvider, useTheme] = createContextHook(() => {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('auto');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('themeMode').then((stored) => {
      if (stored) {
        setMode(stored as ThemeMode);
      }
      setIsLoading(false);
    });
  }, []);

  const currentTheme = mode === 'auto' 
    ? (systemColorScheme === 'dark' ? 'dark' : 'light')
    : mode;

  const colors = theme[currentTheme];

  const toggleTheme = async () => {
    const modes: ThemeMode[] = ['light', 'dark', 'auto'];
    const currentIndex = modes.indexOf(mode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setMode(nextMode);
    await AsyncStorage.setItem('themeMode', nextMode);
  };

  const setThemeMode = async (newMode: ThemeMode) => {
    setMode(newMode);
    await AsyncStorage.setItem('themeMode', newMode);
  };

  return {
    mode,
    currentTheme,
    colors,
    toggleTheme,
    setThemeMode,
    isLoading,
  };
});