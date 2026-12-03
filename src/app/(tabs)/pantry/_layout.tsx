import { Stack } from 'expo-router';

import { STACK_SCREEN_OPTIONS } from '@/config/navigation/stack';

export default function PantryLayout() {
  return (
    <Stack screenOptions={STACK_SCREEN_OPTIONS}>
      <Stack.Screen name="index" options={{ title: 'Pantry' }} />
    </Stack>
  );
}
