import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { Avatar, Card, Icon, Text, useTheme } from 'react-native-paper';

import { impactHaptic, warningHaptic } from '@/lib/haptics';
import { getProductImageUri } from '@/lib/images/productImages';
import { removeProduct } from '@/lib/store/appStore';
import { capitalize, getCategory } from '@/lib/utils';
import type { ProductEntity } from '@/types';

type PantryCardProps = {
  product: ProductEntity;
};

export default function PantryCard({ product }: PantryCardProps) {
  const { colors } = useTheme();
  const imageUri = getProductImageUri(product);
  const title = product.name || product.brand || 'Unnamed product';

  const subtitle = [
    product.name && product.brand,
    capitalize(getCategory(product.categories)),
    product.bestBefore &&
      new Date(product.bestBefore).toLocaleDateString('en-GB'),
  ]
    .filter(Boolean)
    .join('\n');

  const handlePress = () => {
    impactHaptic();
    router.push({
      pathname: '/product/[id]',
      params: { id: product.id },
    });
  };

  const handleDelete = () => {
    warningHaptic();
    removeProduct(product.id);
  };

  return (
    <Swipeable
      containerStyle={{ overflow: 'visible' }}
      overshootRight={false}
      rightThreshold={40}
      renderRightActions={() => (
        <Pressable
          accessibilityRole='button'
          onPress={handleDelete}
          style={[styles.deleteAction, { backgroundColor: colors.error }]}
        >
          <Icon source='trash-can-outline' size={24} color={colors.onError} />
          <Text variant='labelMedium' style={{ color: colors.onError }}>
            Delete
          </Text>
        </Pressable>
      )}
    >
      <Card mode='contained' onPress={handlePress}>
        <Card.Title
          title={title}
          titleVariant='titleMedium'
          subtitle={subtitle || undefined}
          subtitleVariant='bodySmall'
          subtitleNumberOfLines={3}
          leftStyle={styles.avatar}
          left={() =>
            imageUri ? (
              <Avatar.Image source={{ uri: imageUri }} size={56} />
            ) : (
              <Avatar.Icon icon='image-outline' size={56} />
            )
          }
          right={() => (
            <Icon
              source='chevron-right'
              size={24}
              color={colors.onSurfaceVariant}
            />
          )}
          rightStyle={{ marginRight: 16 }}
          style={{ paddingVertical: 12 }}
        />
      </Card>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 56,
    height: 56,
  },
  deleteAction: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    marginLeft: 12,
    width: 104,
    gap: 4,
  },
});
