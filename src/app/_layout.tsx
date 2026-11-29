import 'react-native-gesture-handler';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import Header from '@/components/header';
import { pantrlyDarkTheme, pantrlyLightTheme } from '@/config/themes';
import { hydrateProducts } from '@/lib/store/appStore';

export { ErrorBoundary } from 'expo-router';
export default function RootLayout() {
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? pantrlyDarkTheme : pantrlyLightTheme;
  const base = isDark ? DarkTheme : DefaultTheme;

  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      background: theme.colors.background,
    },
  };

  useEffect(() => {
    void hydrateProducts();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <ThemeProvider value={navigationTheme}>
          <Stack
            screenOptions={{
              header: (props) => <Header {...props} />,
            }}
          >
            <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
            <Stack.Screen name='product/[id]' options={{ title: 'Details' }} />
            <Stack.Screen
              name='scanner'
              options={{
                title: 'Scanner',
                presentation: 'containedModal',
              }}
            />
            <Stack.Screen name='create' options={{ title: 'New product' }} />
            <Stack.Screen name='+not-found' options={{ title: 'Oops!' }} />
          </Stack>
        </ThemeProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
