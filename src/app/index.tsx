import { Link, Stack, router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { FeaturedTripCard } from '@/components/featured-trip-card';
import { Icon } from '@/components/icon';
import { SectionHeader } from '@/components/section-header';
import { ThemedText } from '@/components/themed-text';
import { TripCard } from '@/components/trip-card';
import { MaxContentWidth, Radius, ScreenPadding, Spacing } from '@/constants/theme';
import { useTrips } from '@/context/trips-context';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { upcomingTrips } = useTrips();
  const [featured, ...rest] = upcomingTrips;

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Link href="/new-trip" asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Create a new trip"
                hitSlop={8}
                style={({ pressed }) => ({
                  width: 36,
                  height: 36,
                  borderRadius: Radius.full,
                  backgroundColor: theme.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: pressed ? 0.7 : 1,
                })}>
                <Icon name="plus" size={18} color={theme.primaryContrast} />
              </Pressable>
            </Link>
          ),
        }}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          padding: ScreenPadding,
          paddingBottom: Spacing.xxl,
          gap: Spacing.lg,
          width: '100%',
          maxWidth: MaxContentWidth,
          alignSelf: 'center',
        }}>
        <ThemedText variant="body" color="textSecondary">
          Where to next? Your upcoming adventures live here.
        </ThemedText>

        {featured ? (
          <>
            <View style={{ gap: Spacing.md - Spacing.xs }}>
              <SectionHeader title="Next up" />
              <FeaturedTripCard trip={featured} />
            </View>

            {rest.length > 0 ? (
              <View style={{ gap: Spacing.md - Spacing.xs }}>
                <SectionHeader title="Later this year" detail={`${rest.length} ${rest.length === 1 ? 'trip' : 'trips'}`} />
                <View style={{ gap: Spacing.md - Spacing.xs }}>
                  {rest.map((trip) => (
                    <TripCard key={trip.id} trip={trip} />
                  ))}
                </View>
              </View>
            ) : null}
          </>
        ) : (
          <EmptyState
            icon="compass"
            title="No trips planned yet"
            message="Start with a destination and some dates. You can add activities after."
            actionLabel="Plan a trip"
            onAction={() => router.push('/new-trip')}
          />
        )}
      </ScrollView>
    </>
  );
}
