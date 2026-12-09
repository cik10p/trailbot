import * as Haptics from 'expo-haptics';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Activity } from '@/types/trip';

type ActivityItemProps = {
  activity: Activity;
  onToggle: () => void;
  onDelete: () => void;
};

export function ActivityItem({ activity, onToggle, onDelete }: ActivityItemProps) {
  const theme = useTheme();
  const { completed } = activity;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={activity.title}
        accessibilityState={{ checked: completed }}
        onPress={() => {
          if (process.env.EXPO_OS === 'ios') Haptics.selectionAsync();
          onToggle();
        }}
        style={({ pressed }) => ({
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          gap: Spacing.md - Spacing.xs,
          paddingVertical: Spacing.md - Spacing.xs,
          opacity: pressed ? 0.7 : 1,
        })}>
        <View
          style={{
            width: 26,
            height: 26,
            borderRadius: Radius.full,
            borderWidth: completed ? 0 : 2,
            borderColor: theme.textTertiary,
            backgroundColor: completed ? theme.primary : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {completed ? <Icon name="check" size={14} color={theme.primaryContrast} /> : null}
        </View>

        <View style={{ flex: 1, gap: 2 }}>
          <ThemedText
            variant="bodyStrong"
            color={completed ? 'textTertiary' : 'text'}
            style={{ textDecorationLine: completed ? 'line-through' : 'none' }}>
            {activity.title}
          </ThemedText>
          {activity.time ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.xs }}>
              <Icon name="clock" size={12} color={theme.textTertiary} />
              <ThemedText variant="subhead" color="textTertiary" style={{ fontVariant: ['tabular-nums'] }}>
                {activity.time}
              </ThemedText>
            </View>
          ) : null}
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Delete ${activity.title}`}
        hitSlop={8}
        onPress={onDelete}
        style={({ pressed }) => ({ padding: Spacing.sm, opacity: pressed ? 0.5 : 1 })}>
        <Icon name="trash" size={18} color={theme.textTertiary} />
      </Pressable>
    </View>
  );
}
