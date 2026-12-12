import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { CoverSurface } from '@/components/cover-surface';
import { Icon } from '@/components/icon';
import { ProgressBar } from '@/components/progress-bar';
import { ThemedText } from '@/components/themed-text';
import { CoverOverlay, Radius, Shadows, Spacing, onCover, onCoverMuted } from '@/constants/theme';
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
        accessibilityLabel={`${trip.destination}, ${formatRange(trip.startDate, trip.endDate)}, ${countdownLabel(trip.startDate, trip.endDate)}`}
        style={({ pressed }) => ({
          borderRadius: Radius.xl,
          borderCurve: 'continuous',
          boxShadow: Shadows.hero,
          transform: [{ scale: pressed ? 0.985 : 1 }],
        })}>
        <CoverSurface cover={trip.cover} radius={Radius.xl} style={{ padding: Spacing.lg, minHeight: 244, justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View
              style={{
                backgroundColor: CoverOverlay.chip,
                paddingHorizontal: Spacing.smd,
                paddingVertical: Spacing.xs + 2,
                borderRadius: Radius.full,
              }}>
              <ThemedText variant="caption" style={{ color: onCover }}>
                {countdownLabel(trip.startDate, trip.endDate)}
              </ThemedText>
            </View>
            <Icon name="airplane" size={22} color={onCoverMuted} />
          </View>

          <View style={{ gap: Spacing.mdl }}>
            <View style={{ gap: Spacing.xs }}>
              {trip.subtitle ? (
                <ThemedText variant="caption" style={{ color: onCoverMuted }}>
                  {trip.subtitle}
                </ThemedText>
              ) : null}
              <ThemedText variant="display" style={{ color: onCover }} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
                {trip.destination}
              </ThemedText>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
                <Icon name="calendar" size={14} color={onCoverMuted} />
                <ThemedText variant="subhead" style={{ color: onCoverMuted }} numberOfLines={1}>
                  {formatRange(trip.startDate, trip.endDate)} · {days} {days === 1 ? 'day' : 'days'}
                </ThemedText>
              </View>
            </View>

            <View style={{ gap: Spacing.sm }}>
              <ProgressBar progress={total === 0 ? 0 : done / total} trackColor={CoverOverlay.track} fillColor={onCover} />
              <ThemedText variant="subhead" style={{ color: onCoverMuted, fontVariant: ['tabular-nums'] }}>
                {total === 0 ? 'No activities planned yet' : `${done} of ${total} activities done`}
              </ThemedText>
            </View>
          </View>
        </CoverSurface>
      </Pressable>
    </Link>
  );
}
