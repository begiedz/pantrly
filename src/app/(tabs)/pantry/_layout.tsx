import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function PantryLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Pantry', headerLargeTitle: Platform.OS === 'ios' }} />
    </Stack>
  );
}
