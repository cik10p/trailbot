import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

type SectionHeaderProps = {
  title: string;
  /** Small trailing text, e.g. a count. */
  detail?: string;
};

export function SectionHeader({ title, detail }: SectionHeaderProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: Spacing.sm }}>
      <ThemedText variant="heading" accessibilityRole="header">
        {title}
      </ThemedText>
      {detail ? (
        <ThemedText variant="subhead" color="textSecondary" style={{ fontVariant: ['tabular-nums'] }}>
          {detail}
        </ThemedText>
      ) : null}
    </View>
  );
}
