
import {
  DarkTheme,
  DefaultTheme,
  type Theme,
} from 'expo-router/react-navigation';

export const THEME = {
  light: {
    brand: 'hsl(158.64 62.77% 36.86%)',

    background: 'hsl(140 23.08% 97.45%)',
    foreground: 'hsl(150 23.33% 11.76%)',

    card: 'hsl(0 0% 100%)',
    cardForeground: 'hsl(150 23.33% 11.76%)',

    popover: 'hsl(0 0% 100%)',
    popoverForeground: 'hsl(150 23.33% 11.76%)',

    primary: 'hsl(158.82 68.92% 29.02%)',
    primaryForeground: 'hsl(0 0% 100%)',

    secondary: 'hsl(152.73 29.73% 92.75%)',
    secondaryForeground: 'hsl(156 33.33% 20.59%)',

    muted: 'hsl(144 17.24% 94.31%)',
    mutedForeground: 'hsl(148.42 10.27% 36.27%)',

    accent: 'hsl(152.73 47.83% 90.98%)',
    accentForeground: 'hsl(156.92 62.90% 24.31%)',

    destructive: 'hsl(352.14 67.44% 42.16%)',
    destructiveForeground: 'hsl(0 0% 100%)',

    success: 'hsl(145.26 46.34% 91.96%)',
    successForeground: 'hsl(156.92 62.90% 24.31%)',

    warning: 'hsl(39.51 100% 91.96%)',
    warningForeground: 'hsl(32.38 84% 29.41%)',

    border: 'hsl(147.27 16.42% 86.86%)',
    input: 'hsl(144 8.77% 55.29%)',
    ring: 'hsl(158.82 68.92% 29.02%)',

    radius: '0.625rem',

    chart1: 'hsl(158.64 62.77% 36.86%)',
    chart2: 'hsl(208.33 42.52% 50.20%)',
    chart3: 'hsl(33.93 63.88% 44.51%)',
    chart4: 'hsl(272.11 28.98% 51.96%)',
    chart5: 'hsl(1.71 47.09% 56.27%)',
  },

  dark: {
    brand: 'hsl(158.64 62.77% 36.86%)',

    background: 'hsl(145.71 17.95% 7.65%)',
    foreground: 'hsl(140 27.27% 95.69%)',

    card: 'hsl(150 17.24% 11.37%)',
    cardForeground: 'hsl(140 27.27% 95.69%)',

    popover: 'hsl(147.69 18.84% 13.53%)',
    popoverForeground: 'hsl(140 27.27% 95.69%)',

    primary: 'hsl(157.92 53.65% 54.31%)',
    primaryForeground: 'hsl(152.73 50% 8.63%)',

    secondary: 'hsl(148 17.24% 17.06%)',
    secondaryForeground: 'hsl(144.71 37.78% 91.18%)',

    muted: 'hsl(147.69 16.88% 15.10%)',
    mutedForeground: 'hsl(147 12.82% 69.41%)',

    accent: 'hsl(153.10 31.18% 18.24%)',
    accentForeground: 'hsl(153.13 59.29% 77.84%)',

    destructive: 'hsl(355.18 78.87% 72.16%)',
    destructiveForeground: 'hsl(350 53.57% 10.98%)',

    success: 'hsl(152.57 42.17% 16.27%)',
    successForeground: 'hsl(153.13 59.29% 77.84%)',

    warning: 'hsl(36 44.30% 15.49%)',
    warningForeground: 'hsl(38.79 84.06% 72.94%)',

    border: 'hsl(145.26 15.45% 24.12%)',
    input: 'hsl(146.09 10.70% 42.16%)',
    ring: 'hsl(157.92 53.65% 54.31%)',

    radius: '0.625rem',

    chart1: 'hsl(157.92 53.65% 54.31%)',
    chart2: 'hsl(209.40 61.73% 68.24%)',
    chart3: 'hsl(35.29 72.34% 63.14%)',
    chart4: 'hsl(265.71 49.61% 75.10%)',
    chart5: 'hsl(2.35 77.27% 74.12%)',
  },
} as const;

export const NAV_THEME: Record<'light' | 'dark', Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      background: THEME.light.background,
      border: THEME.light.border,
      card: THEME.light.card,
      notification: THEME.light.destructive,
      primary: THEME.light.primary,
      text: THEME.light.foreground,
    },
  },

  dark: {
    ...DarkTheme,
    colors: {
      background: THEME.dark.background,
      border: THEME.dark.border,
      card: THEME.dark.card,
      notification: THEME.dark.destructive,
      primary: THEME.dark.primary,
      text: THEME.dark.foreground,
    },
  },
};
