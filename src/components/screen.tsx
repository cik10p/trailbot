import type { Ref } from 'react';
import { ScrollView, type ScrollViewInstance, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaxContentWidth, ScreenPadding, Spacing } from '@/constants/theme';

type ScreenProps = ScrollViewProps & {
  ref?: Ref<ScrollViewInstance>;
};

/**
 * Standard scrolling screen body: shared edge padding, vertical rhythm,
 * max content width on tablets, bottom safe-area inset (needed on Android,
 * where `contentInsetAdjustmentBehavior` does nothing), and keyboard handling.
 */
export function Screen({ ref, contentContainerStyle, children, ...props }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const isIOS = process.env.EXPO_OS === 'ios';

  return (
    <ScrollView
      ref={ref}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={isIOS ? 'interactive' : 'on-drag'}
      automaticallyAdjustKeyboardInsets
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        {
          padding: ScreenPadding,
          paddingBottom: Spacing.xxl + insets.bottom,
          gap: Spacing.lg,
          width: '100%',
          maxWidth: MaxContentWidth,
          alignSelf: 'center',
        },
        contentContainerStyle,
      ]}
      {...props}>
      {children}
    </ScrollView>
  );
}
