import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { BottomNavigation } from 'react-native-paper';
import { softHaptic } from '@/lib/haptics';

export default function TabBar({
  state,
  descriptors,
  insets,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  return (
    <BottomNavigation.Bar
      navigationState={state}
      safeAreaInsets={insets}
      onTabPress={({ route, preventDefault }) => {
        const event = emitter.emit({
          type: 'tabPress',
          target: route.key,
          canPreventDefault: true,
        });

        if (event.defaultPrevented) {
          preventDefault();
          return;
        }

        const isFocused = state.routes[state.index]?.key === route.key;

        if (!isFocused) {
          softHaptic();
        }

        navigateToTab(route.key);
      }}
      renderIcon={({ route, focused, color }) => {
        const { options } = descriptors[route.key];

        if (typeof options.tabBarIcon === 'function') {
          return options.tabBarIcon({
            focused,
            color,
            size: 24,
          });
        }

        return null;
      }}
      getLabelText={({ route }) => {
        const { options } = descriptors[route.key];

        if (typeof options.tabBarLabel === 'string') {
          return options.tabBarLabel;
        }

        return (
          options.title ??
          state.routes.find(({ key }) => key === route.key)?.name ??
          route.key
        );
      }}
    />
  );
}
