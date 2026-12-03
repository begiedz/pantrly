import { Stack } from 'expo-router';

import { STACK_SCREEN_OPTIONS } from '@/config/navigation/stack';

export default function InventoryLayout() {
  return (
    <Stack screenOptions={STACK_SCREEN_OPTIONS}>
      <Stack.Screen name="index" options={{ title: 'Inventory' }} />
    </Stack>
  );
}
