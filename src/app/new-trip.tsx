import { Stack, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Button } from '@/components/button';
import { CoverPicker } from '@/components/cover-picker';
import { DateField } from '@/components/date-field';
import { TextField } from '@/components/text-field';
import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, ScreenPadding, Spacing, type CoverKey } from '@/constants/theme';
import { useTrips } from '@/context/trips-context';
import { useTheme } from '@/hooks/use-theme';
import { addDays, toISODate, today } from '@/utils/dates';

export default function NewTripScreen() {
  const theme = useTheme();
  const { addTrip } = useTrips();

  const [destination, setDestination] = useState('');
  const [country, setCountry] = useState('');
  const [start, setStart] = useState(() => addDays(today(), 14));
  const [end, setEnd] = useState(() => addDays(today(), 21));
  const [cover, setCover] = useState<CoverKey>('ocean');
  const [touched, setTouched] = useState(false);

  const destinationError = touched && destination.trim().length === 0 ? 'Where are you going?' : undefined;
  const canSave = destination.trim().length > 0 && end >= start;

  function handleStartChange(date: Date) {
    setStart(date);
    // Keep the range valid: push the end date out if it now falls before the start.
    if (end < date) setEnd(date);
  }

  function handleSave() {
    setTouched(true);
    if (!canSave) return;
    const id = addTrip({
      destination: destination.trim(),
      subtitle: country.trim() || undefined,
      startDate: toISODate(start),
      endDate: toISODate(end),
      cover,
    });
    router.replace({ pathname: '/trip/[id]', params: { id } });
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable accessibilityRole="button" onPress={() => router.back()} hitSlop={8}>
              <ThemedText variant="bodyStrong" color="primary">
                Cancel
              </ThemedText>
            </Pressable>
          ),
        }}
      />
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
        <View style={{ gap: Spacing.md }}>
          <TextField
            label="Destination"
            placeholder="Kyoto, Lisbon, Banff…"
            value={destination}
            onChangeText={setDestination}
            autoCapitalize="words"
            returnKeyType="next"
            error={destinationError}
          />
          <TextField
            label="Country or region (optional)"
            placeholder="Japan"
            value={country}
            onChangeText={setCountry}
            autoCapitalize="words"
            returnKeyType="done"
          />
        </View>

        <View style={{ gap: Spacing.sm }}>
          <ThemedText variant="caption" color="textSecondary">
            Dates
          </ThemedText>
          <DateField label="Starts" value={start} onChange={handleStartChange} minimumDate={today()} />
          <DateField label="Ends" value={end} onChange={setEnd} minimumDate={start} />
        </View>

        <View style={{ gap: Spacing.sm }}>
          <ThemedText variant="caption" color="textSecondary">
            Cover
          </ThemedText>
          <CoverPicker value={cover} onChange={setCover} />
        </View>

        <Button title="Create trip" icon="plus" onPress={handleSave} disabled={!canSave && touched} style={{ marginTop: Spacing.sm }} />
        {!canSave && touched ? (
          <ThemedText variant="subhead" color="textTertiary" style={{ textAlign: 'center', color: theme.textTertiary }}>
            Add a destination to continue.
          </ThemedText>
        ) : null}
      </ScrollView>
    </>
  );
}
