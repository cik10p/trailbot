import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, TextInput, View } from 'react-native';

import { ActivityItem } from '@/components/activity-item';
import { Button } from '@/components/button';
import { EmptyState } from '@/components/empty-state';
import { Icon } from '@/components/icon';
import { ProgressBar } from '@/components/progress-bar';
import { SectionHeader } from '@/components/section-header';
import { ThemedText } from '@/components/themed-text';
import {
  Covers,
  MaxContentWidth,
  Radius,
  ScreenPadding,
  Shadows,
  Spacing,
  Type,
  coverGradient,
  onCover,
  onCoverMuted,
} from '@/constants/theme';
import { useTrips } from '@/context/trips-context';
import { useTheme } from '@/hooks/use-theme';
import { countdownLabel, formatRange, tripLength } from '@/utils/dates';

export default function TripDetailsScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTrip, addActivity, toggleActivity, deleteActivity, deleteTrip } = useTrips();
  const [draft, setDraft] = useState('');

  const trip = getTrip(id);

  if (!trip) {
    return (
      <>
        <Stack.Screen options={{ title: 'Trip' }} />
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <EmptyState
            icon="compass"
            title="Trip not found"
            message="This trip may have been deleted."
            actionLabel="Back to trips"
            onAction={() => router.dismissTo('/')}
          />
        </View>
      </>
    );
  }

  const done = trip.activities.filter((a) => a.completed).length;
  const total = trip.activities.length;
  const days = tripLength(trip.startDate, trip.endDate);

  function submitActivity() {
    const title = draft.trim();
    if (!title || !trip) return;
    addActivity(trip.id, title);
    setDraft('');
  }

  function confirmDelete() {
    if (!trip) return;
    Alert.alert(`Delete ${trip.destination}?`, 'This trip and its activities will be removed.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTrip(trip.id);
          router.dismissTo('/');
        },
      },
    ]);
  }

  return (
    <>
      <Stack.Screen options={{ title: trip.destination }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{
          padding: ScreenPadding,
          paddingBottom: Spacing.xxl,
          gap: Spacing.lg,
          width: '100%',
          maxWidth: MaxContentWidth,
          alignSelf: 'center',
        }}>
        {/* Summary */}
        <View
          style={{
            borderRadius: Radius.xl,
            borderCurve: 'continuous',
            backgroundColor: Covers[trip.cover].from,
            experimental_backgroundImage: coverGradient(trip.cover),
            boxShadow: Shadows.hero,
            padding: Spacing.lg,
            gap: Spacing.lg,
          }}>
          <View style={{ gap: Spacing.xs }}>
            <ThemedText variant="caption" style={{ color: onCoverMuted }}>
              {countdownLabel(trip.startDate, trip.endDate)}
            </ThemedText>
            <ThemedText variant="display" style={{ color: onCover }} numberOfLines={2}>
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
            <Stat label="Dates" value={formatRange(trip.startDate, trip.endDate)} />
            <Stat label="Length" value={`${days} ${days === 1 ? 'day' : 'days'}`} />
            <Stat label="Done" value={total === 0 ? '–' : `${done}/${total}`} />
          </View>

          <ProgressBar
            progress={total === 0 ? 0 : done / total}
            trackColor="rgba(255, 255, 255, 0.28)"
            fillColor={onCover}
          />
        </View>

        {/* Activities */}
        <View style={{ gap: Spacing.md - Spacing.xs }}>
          <SectionHeader title="Activities" detail={total === 0 ? undefined : `${done} of ${total} done`} />

          <View
            style={{
              backgroundColor: theme.surface,
              borderRadius: Radius.lg,
              borderCurve: 'continuous',
              paddingHorizontal: Spacing.md,
              boxShadow: Shadows.card,
            }}>
            {trip.activities.length === 0 ? (
              <ThemedText variant="body" color="textSecondary" style={{ paddingVertical: Spacing.lg, textAlign: 'center' }}>
                Nothing planned yet. Add your first activity below.
              </ThemedText>
            ) : (
              trip.activities.map((activity, index) => (
                <View
                  key={activity.id}
                  style={{
                    borderTopWidth: index === 0 ? 0 : 1,
                    borderTopColor: theme.border,
                  }}>
                  <ActivityItem
                    activity={activity}
                    onToggle={() => toggleActivity(trip.id, activity.id)}
                    onDelete={() => deleteActivity(trip.id, activity.id)}
                  />
                </View>
              ))
            )}
          </View>

          {/* Add activity */}
          <View style={{ flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' }}>
            <TextInput
              accessibilityLabel="New activity"
              placeholder="Add an activity"
              placeholderTextColor={theme.textTertiary}
              selectionColor={theme.primary}
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={submitActivity}
              returnKeyType="done"
              submitBehavior="submit"
              style={[
                Type.body,
                {
                  flex: 1,
                  color: theme.text,
                  backgroundColor: theme.surface,
                  borderRadius: Radius.md,
                  borderCurve: 'continuous',
                  borderWidth: 1.5,
                  borderColor: theme.border,
                  paddingHorizontal: Spacing.md,
                  minHeight: 52,
                },
              ]}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add activity"
              accessibilityState={{ disabled: draft.trim().length === 0 }}
              disabled={draft.trim().length === 0}
              onPress={submitActivity}
              style={({ pressed }) => ({
                width: 52,
                height: 52,
                borderRadius: Radius.md,
                borderCurve: 'continuous',
                backgroundColor: theme.primary,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: draft.trim().length === 0 ? 0.4 : pressed ? 0.8 : 1,
              })}>
              <Icon name="plus" size={20} color={theme.primaryContrast} />
            </Pressable>
          </View>
        </View>

        <Button title="Delete trip" variant="destructive" icon="trash" onPress={confirmDelete} style={{ marginTop: Spacing.md }} />
      </ScrollView>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1, gap: 2 }}>
      <ThemedText variant="caption" style={{ color: onCoverMuted }}>
        {label}
      </ThemedText>
      <ThemedText variant="bodyStrong" style={{ color: onCover, fontVariant: ['tabular-nums'] }} numberOfLines={1}>
        {value}
      </ThemedText>
    </View>
  );
}
