import { cn } from '@/lib/utils';
import { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

type ScreenProps = {
  children: ReactNode;
  className?: string;
  safeAreaTop?: boolean;
} & (
  | {
      scrollable?: true;
      contentClassName?: string;
    }
  | {
      scrollable: false;
      contentClassName?: never;
    }
);

export function Screen({
  children,
  scrollable = true,
  className,
  contentClassName,
}: ScreenProps) {


  if (!scrollable) {
    return (
      <View className={cn('flex-1',className)}>{children}</View>
    );
  }

  return (
    <ScrollView
      className={cn('flex-1',className)}
      contentContainerClassName={cn('p-4', contentClassName)}
    >
      {children}
    </ScrollView>
  );
}