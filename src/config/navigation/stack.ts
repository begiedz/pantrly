import type { Stack } from 'expo-router';
import type { ComponentProps } from 'react';
import { Platform } from 'react-native';

type StackScreenOptions = ComponentProps<typeof Stack>['screenOptions'];

export const STACK_SCREEN_OPTIONS = Platform.select<StackScreenOptions>({
  ios: {
    headerLargeTitleEnabled: true,
    scrollEdgeEffects: {
      top: 'soft',
    },
  },
});
