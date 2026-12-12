import * as Haptics from 'expo-haptics';
import { Stack, router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, View, type TextInputInstance } from 'react-native';

import { Button } from '@/components/button';
import { CoverPicker } from '@/components/cover-picker';
import { DateField } from '@/components/date-field';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { ThemedText } from '@/components/themed-text';
import { Spacing, type CoverKey } from '@/constants/theme';
import { useTrips } from '@/context/trips-context';
import { addDays, toISODate, today } from '@/utils/dates';

export default function NewTripScreen() {
  const { addTrip } = useTrips();
  const countryRef = useRef<TextInputInstance>(null);

  const [destination, setDestination] = useState('');
  const [country, setCountry] = useState('');
  const [start, setStart] = useState(() => addDays(today(), 14));
  const [end, setEnd] = useState(() => addDays(today(), 21));
  const [cover, setCover] = useState<CoverKey>('ocean');
  const [submitted, setSubmitted] = useState(false);

  const destinationValid = destination.trim().length > 0;
  const destinationError = submitted && !destinationValid ? 'Add a destination to create your trip.' : undefined;

  function handleStartChange(date: Date) {
    setStart(date);
    // Keep the range valid: push the end date out if it now falls before the start.
    if (end < date) setEnd(date);
  }

  function handleSave() {
    setSubmitted(true);
    if (!destinationValid) return;
    if (process.env.EXPO_OS === 'ios') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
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
            <Pressable accessibilityRole="button" accessibilityLabel="Cancel" onPress={() => router.back()} hitSlop={8}>
              <ThemedText variant="bodyStrong" color="primary">
                Cancel
              </ThemedText>
            </Pressable>
          ),
        }}
      />
      <Screen>
        <View style={{ gap: Spacing.xs }}>
          <ThemedText variant="title">Where to next?</ThemedText>
          <ThemedText variant="body" color="textSecondary">
            Choose a destination and when you are going. You can add activities afterwards.
          </ThemedText>
        </View>

        <View style={{ gap: Spacing.md }}>
          <TextField
            label="Destination"
            placeholder="Kyoto, Lisbon, Banff…"
            value={destination}
            onChangeText={setDestination}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => countryRef.current?.focus()}
            error={destinationError}
          />
          <TextField
            ref={countryRef}
            label="Country or region (optional)"
            placeholder="Japan"
            value={country}
            onChangeText={setCountry}
            autoCapitalize="words"
            returnKeyType="done"
            onSubmitEditing={handleSave}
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
            Cover colour
          </ThemedText>
          <CoverPicker value={cover} onChange={setCover} />
        </View>

        <Button title="Create trip" icon="plus" onPress={handleSave} />
      </Screen>
    </>
  );
}
