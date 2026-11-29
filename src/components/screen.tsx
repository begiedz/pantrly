import type { PropsWithChildren } from 'react';
import {
  ScrollView,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { useTheme } from 'react-native-paper';

type ScreenProps = PropsWithChildren<{
  scrollable?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
}>;

export default function Screen({
  children,
  scrollable = true,
  style,
  contentContainerStyle,
}: ScreenProps) {
  const { colors } = useTheme();

  const containerStyle = [
    styles.container,
    { backgroundColor: colors.background },
    style,
  ];

  const contentStyle = [styles.content, contentContainerStyle];

  if (!scrollable) {
    return <View style={[containerStyle, contentStyle]}>{children}</View>;
  }

  return (
    <ScrollView style={containerStyle} contentContainerStyle={contentStyle}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
});
