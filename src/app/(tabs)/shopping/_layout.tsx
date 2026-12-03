import { Stack } from 'expo-router';

import { STACK_SCREEN_OPTIONS } from '@/config/navigation/stack';

export default function ShoppingLayout() {
  return (
    <Stack screenOptions={STACK_SCREEN_OPTIONS}>
      <Stack.Screen name="index" options={{ title: 'Shopping' }} />
    </Stack>
  );
}
