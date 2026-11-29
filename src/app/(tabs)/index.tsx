import { useStore } from '@tanstack/react-store';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { FAB } from 'react-native-paper';
import Card from '@/components/card';
import EmptyList from '@/components/pantry/empty-list';
import Screen from '@/components/screen';
import { impactHaptic, selectionHaptic } from '@/lib/haptics';
import { appStore } from '@/lib/store/appStore';

export default function PantryScreen() {
  const products = useStore(appStore, (state) => state.products);
  const [open, setOpen] = useState(false);

  const onStateChange = ({ open }: { open: boolean }) => {
    selectionHaptic();
    setOpen(open);
  };

  return (
    <Screen scrollable={false} contentContainerStyle={{ padding: 0 }}>
      <FlatList
        contentInsetAdjustmentBehavior='automatic'
        contentContainerStyle={{ flexGrow: 1, padding: 16 }}
        data={products}
        renderItem={({ item }) => <Card product={item} />}
        keyExtractor={(product) => product.id}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={EmptyList}
      />
      <FAB.Group
        open={open}
        visible
        icon={open ? 'format-list-bulleted' : 'plus'}
        actions={[
          {
            icon: 'pencil',
            label: 'Manual',
            onPress: () => {
              impactHaptic();
              router.push('/create');
            },
          },
          {
            icon: 'barcode-scan',
            label: 'Scan',
            onPress: () => {
              impactHaptic();
              router.push('/scanner');
            },
          },
        ]}
        onStateChange={onStateChange}
      />
    </Screen>
  );
}

const Separator = () => <View style={{ height: 16 }} />;
