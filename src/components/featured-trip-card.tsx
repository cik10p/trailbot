import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ProgressBar } from '@/components/progress-bar';
import { ThemedText } from '@/components/themed-text';
import { Covers, Radius, Shadows, Spacing, coverGradient, onCover, onCoverMuted } from '@/constants/theme';
import type { Trip } from '@/types/trip';
import { countdownLabel, formatRange, tripLength } from '@/utils/dates';

export function FeaturedTripCard({ trip }: { trip: Trip }) {
  const done = trip.activities.filter((a) => a.completed).length;
  const total = trip.activities.length;
  const days = tripLength(trip.startDate, trip.endDate);

  return (
    <Link href={{ pathname: '/trip/[id]', params: { id: trip.id } }} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${trip.destination}, ${formatRange(trip.startDate, trip.endDate)}`}
        style={({ pressed }) => ({
          borderRadius: Radius.xl,
          borderCurve: 'continuous',
          // Solid fallback color under the gradient.
          backgroundColor: Covers[trip.cover].from,
          experimental_backgroundImage: coverGradient(trip.cover),
          boxShadow: Shadows.hero,
          padding: Spacing.lg,
          minHeight: 232,
          justifyContent: 'space-between',
          overflow: 'hidden',
          transform: [{ scale: pressed ? 0.985 : 1 }],
        })}>
        {/* Decorative glow in the corner */}
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 200,
            height: 200,
            borderRadius: Radius.full,
            backgroundColor: 'rgba(255, 255, 255, 0.14)',
          }}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.22)',
              paddingHorizontal: Spacing.md - Spacing.xs,
              paddingVertical: Spacing.xs + 1,
              borderRadius: Radius.full,
            }}>
            <ThemedText variant="caption" style={{ color: onCover }}>
              {countdownLabel(trip.startDate, trip.endDate)}
            </ThemedText>
          </View>
          <Icon name="airplane" size={22} color={onCoverMuted} />
        </View>

        <View style={{ gap: Spacing.md }}>
          <View style={{ gap: Spacing.xs }}>
            <ThemedText variant="display" style={{ color: onCover }} numberOfLines={1}>
              {trip.destination}
            </ThemedText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
              <Icon name="calendar" size={14} color={onCoverMuted} />
              <ThemedText variant="subhead" style={{ color: onCoverMuted }} numberOfLines={1}>
                {formatRange(trip.startDate, trip.endDate)} · {days} {days === 1 ? 'day' : 'days'}
                {trip.subtitle ? ` · ${trip.subtitle}` : ''}
              </ThemedText>
            </View>
          </View>

          <View style={{ gap: Spacing.sm }}>
            <ProgressBar
              progress={total === 0 ? 0 : done / total}
              trackColor="rgba(255, 255, 255, 0.28)"
              fillColor={onCover}
            />
            <ThemedText variant="subhead" style={{ color: onCoverMuted, fontVariant: ['tabular-nums'] }}>
              {total === 0 ? 'No activities planned yet' : `${done} of ${total} activities done`}
            </ThemedText>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
