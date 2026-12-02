import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function ShoppingLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Shopping', headerLargeTitle: Platform.OS === 'ios' }} />
    </Stack>
  );
}
