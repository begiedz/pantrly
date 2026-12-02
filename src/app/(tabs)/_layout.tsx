import { Lucide } from '@react-native-vector-icons/lucide';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { Platform } from 'react-native';
import { useHslColor } from '@/hooks/use-hsl-color';

export default function AppTabs() {
  const card = useHslColor('--card');
  const mutedForeground = useHslColor('--muted-foreground');
  const primary = useHslColor('--primary');
  const accent = useHslColor('--accent');

  return (
    <NativeTabs
      rippleColor={card}
      backgroundColor={card}
      indicatorColor={Platform.OS === 'android' ? accent : primary}
      iconColor={{
        default: mutedForeground,
        selected: primary,
      }}
      labelStyle={{
        default: {
          color: mutedForeground,
        },
        selected: {
          color: primary,
        },
      }}
    >
      <NativeTabs.Trigger name="pantry">
        <NativeTabs.Trigger.Label>Pantry</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<NativeTabs.Trigger.VectorIcon family={Lucide} name="warehouse" />}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="inventory">
        <NativeTabs.Trigger.Label>Inventory</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<NativeTabs.Trigger.VectorIcon family={Lucide} name="boxes" />}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="shopping">
        <NativeTabs.Trigger.Label>Shopping</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<NativeTabs.Trigger.VectorIcon family={Lucide} name="shopping-cart" />}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<NativeTabs.Trigger.VectorIcon family={Lucide} name="settings" />}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
