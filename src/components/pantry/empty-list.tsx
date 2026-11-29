import { Link } from 'expo-router';

import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Text } from 'react-native-paper';

export default function EmptyList() {
  const { width } = useWindowDimensions();
  const imageSize = Math.min(width * 0.26, 120);

  return (
    <View style={styles.emptyState}>
      <Image
        style={[styles.emptyImage, { width: imageSize, height: imageSize }]}
        resizeMode='contain'
        source={require('@/assets/images/icon.png')}
      />

      <View style={styles.emptyTextBlock}>
        <Text style={styles.emptyTitle}>Welcome to Pantrly!</Text>
        <Text style={styles.emptySubtitle}>Your current pantry is empty.</Text>

        <Link href='/scanner' style={styles.emptyLink}>
          <Text>Let&apos;s start by scanning some items!</Text>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 24,
  },
  emptyImage: {
    marginBottom: 16,
  },
  emptyTextBlock: {
    alignItems: 'center',
    maxWidth: 360,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptySubtitle: {
    textAlign: 'center',
  },
  emptyLink: {
    marginTop: 16,
    textDecorationLine: 'underline',
  },
});
