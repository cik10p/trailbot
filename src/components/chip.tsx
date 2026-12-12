import { Pressable } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ChipProps = {
  label: string;
  onPress: () => void;
};

/** Tappable suggestion pill (e.g. quick-add activities). */
export function Chip({ label, onPress }: ChipProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Add ${label}`}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        paddingVertical: Spacing.sm,
        paddingLeft: Spacing.smd,
        paddingRight: Spacing.md,
        borderRadius: Radius.full,
        backgroundColor: theme.primarySoft,
        opacity: pressed ? 0.7 : 1,
      })}>
      <Icon name="plus" size={13} color={theme.primary} />
      <ThemedText variant="subhead" color="primary">
        {label}
      </ThemedText>
    </Pressable>
  );
}
