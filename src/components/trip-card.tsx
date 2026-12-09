import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Covers, Radius, Shadows, Spacing, coverGradient, onCover } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Trip } from '@/types/trip';
import { countdownLabel, formatRange } from '@/utils/dates';

export function TripCard({ trip }: { trip: Trip }) {
  const theme = useTheme();
  const total = trip.activities.length;
  const done = trip.activities.filter((a) => a.completed).length;

  return (
    <Link href={{ pathname: '/trip/[id]', params: { id: trip.id } }} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${trip.destination}, ${formatRange(trip.startDate, trip.endDate)}`}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: Spacing.md,
          padding: Spacing.md - Spacing.xs,
          borderRadius: Radius.lg,
          borderCurve: 'continuous',
          backgroundColor: theme.surface,
          boxShadow: Shadows.card,
          opacity: pressed ? 0.85 : 1,
        })}>
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: Radius.md,
            borderCurve: 'continuous',
            backgroundColor: Covers[trip.cover].from,
            experimental_backgroundImage: coverGradient(trip.cover),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <ThemedText variant="heading" style={{ color: onCover }}>
            {trip.destination.charAt(0).toUpperCase()}
          </ThemedText>
        </View>

        <View style={{ flex: 1, gap: 2 }}>
          <ThemedText variant="heading" numberOfLines={1}>
            {trip.destination}
          </ThemedText>
          <ThemedText variant="subhead" color="textSecondary" numberOfLines={1}>
            {formatRange(trip.startDate, trip.endDate)}
            {trip.subtitle ? ` · ${trip.subtitle}` : ''}
          </ThemedText>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginTop: Spacing.xs }}>
            <ThemedText variant="caption" color="primary">
              {countdownLabel(trip.startDate, trip.endDate)}
            </ThemedText>
            {total > 0 ? (
              <ThemedText variant="caption" color="textTertiary" style={{ fontVariant: ['tabular-nums'] }}>
                {done}/{total} done
              </ThemedText>
            ) : null}
          </View>
        </View>

        <Icon name="chevron" size={16} color={theme.textTertiary} />
      </Pressable>
    </Link>
  );
}
