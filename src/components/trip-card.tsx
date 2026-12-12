import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { CoverSurface } from '@/components/cover-surface';
import { Icon } from '@/components/icon';
import { ProgressBar } from '@/components/progress-bar';
import { ThemedText } from '@/components/themed-text';
import { Radius, Shadows, Spacing, onCover } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Trip } from '@/types/trip';
import { countdownLabel, formatRange, tripLength } from '@/utils/dates';

export function TripCard({ trip }: { trip: Trip }) {
  const theme = useTheme();
  const total = trip.activities.length;
  const done = trip.activities.filter((a) => a.completed).length;
  const days = tripLength(trip.startDate, trip.endDate);

  return (
    <Link href={{ pathname: '/trip/[id]', params: { id: trip.id } }} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${trip.destination}, ${formatRange(trip.startDate, trip.endDate)}, ${countdownLabel(trip.startDate, trip.endDate)}`}
        style={({ pressed }) => ({
          padding: Spacing.smd,
          gap: Spacing.smd,
          borderRadius: Radius.lg,
          borderCurve: 'continuous',
          backgroundColor: theme.surface,
          boxShadow: Shadows.card,
          opacity: pressed ? 0.88 : 1,
          transform: [{ scale: pressed ? 0.99 : 1 }],
        })}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
          <CoverSurface
            cover={trip.cover}
            radius={Radius.md}
            style={{ width: 68, height: 68, alignItems: 'center', justifyContent: 'center' }}>
            <ThemedText variant="title" style={{ color: onCover }}>
              {trip.destination.charAt(0).toUpperCase()}
            </ThemedText>
          </CoverSurface>

          <View style={{ flex: 1, gap: 2 }}>
            <ThemedText variant="heading" numberOfLines={1}>
              {trip.destination}
            </ThemedText>
            <ThemedText variant="subhead" color="textSecondary" numberOfLines={1}>
              {formatRange(trip.startDate, trip.endDate)} · {days} {days === 1 ? 'day' : 'days'}
            </ThemedText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginTop: Spacing.xs }}>
              <View
                style={{
                  backgroundColor: theme.primarySoft,
                  paddingHorizontal: Spacing.sm,
                  paddingVertical: 2,
                  borderRadius: Radius.full,
                }}>
                <ThemedText variant="caption" color="primary">
                  {countdownLabel(trip.startDate, trip.endDate)}
                </ThemedText>
              </View>
              {trip.subtitle ? (
                <ThemedText variant="subhead" color="textTertiary" numberOfLines={1} style={{ flexShrink: 1 }}>
                  {trip.subtitle}
                </ThemedText>
              ) : null}
            </View>
          </View>

          <Icon name="chevron" size={16} color={theme.textTertiary} />
        </View>

        {total > 0 ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.smd, paddingHorizontal: Spacing.xs }}>
            <View style={{ flex: 1 }}>
              <ProgressBar progress={done / total} trackColor={theme.surfaceMuted} fillColor={theme.primary} height={4} />
            </View>
            <ThemedText variant="caption" color="textTertiary" style={{ fontVariant: ['tabular-nums'] }}>
              {done}/{total}
            </ThemedText>
          </View>
        ) : null}
      </Pressable>
    </Link>
  );
}
