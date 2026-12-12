import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, Pressable, View, type ScrollViewInstance } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';

import { ActivityItem } from '@/components/activity-item';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { CoverSurface } from '@/components/cover-surface';
import { EmptyState } from '@/components/empty-state';
import { Icon } from '@/components/icon';
import { ProgressBar } from '@/components/progress-bar';
import { Screen } from '@/components/screen';
import { SectionHeader } from '@/components/section-header';
import { TextField } from '@/components/text-field';
import { ThemedText } from '@/components/themed-text';
import { CoverOverlay, Radius, Shadows, Spacing, onCover, onCoverMuted } from '@/constants/theme';
import { useTrips } from '@/context/trips-context';
import { useTheme } from '@/hooks/use-theme';
import { countdownLabel, formatRange, tripLength } from '@/utils/dates';

const SUGGESTIONS = ['Book flights', 'Reserve hotel', 'Pack bags', 'Plan day one'];

export default function TripDetailsScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTrip, addActivity, toggleActivity, deleteActivity, deleteTrip } = useTrips();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [draft, setDraft] = useState('');

  const trip = getTrip(id);

  if (!trip) {
    return (
      <>
        <Stack.Screen options={{ title: 'Trip' }} />
        <Screen>
          <EmptyState
            icon="compass"
            title="Trip not found"
            message="This trip may have been deleted."
            actionLabel="Back to trips"
            onAction={() => router.dismissTo('/')}
          />
        </Screen>
      </>
    );
  }

  const tripId = trip.id;
  const done = trip.activities.filter((a) => a.completed).length;
  const total = trip.activities.length;
  const days = tripLength(trip.startDate, trip.endDate);
  const canAdd = draft.trim().length > 0;

  function submitActivity() {
    const title = draft.trim();
    if (!title) return;
    addActivity(tripId, title);
    setDraft('');
    // Keep the new row (and the input) visible above the keyboard.
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }

  function confirmDelete() {
    Alert.alert(`Delete ${trip?.destination}?`, 'This trip and all of its activities will be removed.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTrip(tripId);
          router.dismissTo('/');
        },
      },
    ]);
  }

  return (
    <>
      <Stack.Screen options={{ title: trip.destination }} />
      <Screen ref={scrollRef}>
        {/* Summary */}
        <CoverSurface
          cover={trip.cover}
          radius={Radius.xl}
          style={{ padding: Spacing.lg, gap: Spacing.lg, boxShadow: Shadows.hero }}>
          <View style={{ gap: Spacing.xs }}>
            <View
              style={{
                alignSelf: 'flex-start',
                backgroundColor: CoverOverlay.chip,
                paddingHorizontal: Spacing.smd,
                paddingVertical: Spacing.xs + 2,
                borderRadius: Radius.full,
                marginBottom: Spacing.sm,
              }}>
              <ThemedText variant="caption" style={{ color: onCover }}>
                {countdownLabel(trip.startDate, trip.endDate)}
              </ThemedText>
            </View>
            <ThemedText variant="display" style={{ color: onCover }} numberOfLines={2} selectable>
              {trip.destination}
            </ThemedText>
            {trip.subtitle ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.xs }}>
                <Icon name="location" size={14} color={onCoverMuted} />
                <ThemedText variant="subhead" style={{ color: onCoverMuted }}>
                  {trip.subtitle}
                </ThemedText>
              </View>
            ) : null}
          </View>

          <View style={{ flexDirection: 'row', gap: Spacing.md }}>
            <Stat label="Dates" value={formatRange(trip.startDate, trip.endDate)} grow={1.6} />
            <Stat label="Length" value={`${days} ${days === 1 ? 'day' : 'days'}`} />
            <Stat label="Done" value={total === 0 ? '–' : `${done}/${total}`} />
          </View>

          <ProgressBar progress={total === 0 ? 0 : done / total} trackColor={CoverOverlay.track} fillColor={onCover} />
        </CoverSurface>

        {/* Activities */}
        <View style={{ gap: Spacing.smd }}>
          <SectionHeader title="Activities" detail={total === 0 ? undefined : `${done} of ${total} done`} />

          <View
            style={{
              backgroundColor: theme.surface,
              borderRadius: Radius.lg,
              borderCurve: 'continuous',
              paddingHorizontal: Spacing.md,
              boxShadow: Shadows.card,
            }}>
            {total === 0 ? (
              <EmptyState compact icon="list" title="Nothing planned yet" message="Add your first activity below, or start with an idea.">
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: Spacing.sm, marginTop: Spacing.sm }}>
                  {SUGGESTIONS.map((label) => (
                    <Chip key={label} label={label} onPress={() => addActivity(tripId, label)} />
                  ))}
                </View>
              </EmptyState>
            ) : (
              trip.activities.map((activity, index) => (
                <Animated.View
                  key={activity.id}
                  entering={FadeIn.duration(250)}
                  layout={LinearTransition}
                  style={{ borderTopWidth: index === 0 ? 0 : 1, borderTopColor: theme.border }}>
                  <ActivityItem
                    activity={activity}
                    onToggle={() => toggleActivity(tripId, activity.id)}
                    onDelete={() => deleteActivity(tripId, activity.id)}
                  />
                </Animated.View>
              ))
            )}
          </View>

          {/* Add activity */}
          <View style={{ flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start' }}>
            <View style={{ flex: 1 }}>
              <TextField
                placeholder="Add an activity"
                value={draft}
                onChangeText={setDraft}
                onFocus={() => setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 250)}
                onSubmitEditing={submitActivity}
                returnKeyType="done"
                // Keep the keyboard open so several activities can be added in a row.
                submitBehavior="submit"
              />
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add activity"
              accessibilityState={{ disabled: !canAdd }}
              disabled={!canAdd}
              onPress={submitActivity}
              style={({ pressed }) => ({
                width: 52,
                height: 52,
                borderRadius: Radius.md,
                borderCurve: 'continuous',
                backgroundColor: theme.primary,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: !canAdd ? 0.4 : pressed ? 0.85 : 1,
              })}>
              <Icon name="plus" size={20} color={theme.primaryContrast} />
            </Pressable>
          </View>
        </View>

        <Button title="Delete trip" variant="destructive" size="md" icon="trash" onPress={confirmDelete} style={{ marginTop: Spacing.md }} />
      </Screen>
    </>
  );
}

function Stat({ label, value, grow = 1 }: { label: string; value: string; grow?: number }) {
  return (
    <View style={{ flex: grow, gap: 2 }}>
      <ThemedText variant="caption" style={{ color: onCoverMuted }}>
        {label}
      </ThemedText>
      <ThemedText variant="bodyStrong" style={{ color: onCover, fontVariant: ['tabular-nums'] }} numberOfLines={1}>
        {value}
      </ThemedText>
    </View>
  );
}
