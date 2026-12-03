import { Lucide, type LucideIconName } from '@react-native-vector-icons/lucide';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { Platform } from 'react-native';
import { useHslColor } from '@/hooks/use-hsl-color';
import { capitalize } from '@/lib/utils';

type Tab = {
  name: string;
  icon: LucideIconName;
};

const tabs = [
  { name: 'pantry', icon: 'refrigerator' },
  { name: 'inventory', icon: 'boxes' },
  { name: 'shopping', icon: 'shopping-cart' },
  { name: 'settings', icon: 'settings' },
] as const satisfies readonly Tab[];

const { Trigger } = NativeTabs;
const { Label, Icon, VectorIcon } = Trigger;

const lucideIcon = (name: LucideIconName) => <VectorIcon family={Lucide} name={name} />;

export default function AppTabs() {
  const card = useHslColor('--card');
  const mutedForeground = useHslColor('--muted-foreground');
  const primary = useHslColor('--primary');
  const accent = useHslColor('--accent');

  return (
    <NativeTabs
      rippleColor={card}
      backgroundColor={card}
      indicatorColor={accent}
      iconColor={{
        default: mutedForeground,
        selected: primary,
      }}
      labelStyle={Platform.select({
        android: {
          default: { color: mutedForeground },
          selected: { color: primary },
        },
      })}
    >
      {tabs.map(({ name, icon }) => (
        <Trigger key={name} name={name}>
          <Label>{capitalize(name)}</Label>
          <Icon src={lucideIcon(icon)} />
        </Trigger>
      ))}
    </NativeTabs>
  );
}
