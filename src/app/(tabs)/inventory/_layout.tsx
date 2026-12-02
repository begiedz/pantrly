import { Stack } from 'expo-router';

export default function InventoryLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Inventory', headerLargeTitleEnabled: true }} />
    </Stack>
  );
}
