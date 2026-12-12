import { Link, Stack, router } from 'expo-router';
import { Pressable, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { EmptyState } from '@/components/empty-state';
import { FeaturedTripCard } from '@/components/featured-trip-card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { SectionHeader } from '@/components/section-header';
import { ThemedText } from '@/components/themed-text';
import { TripCard } from '@/components/trip-card';
import { Radius, Spacing } from '@/constants/theme';
import { useTrips } from '@/context/trips-context';
import { useTheme } from '@/hooks/use-theme';
import { daysUntil } from '@/utils/dates';

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return 'Still up?';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const theme = useTheme();
  const { upcomingTrips } = useTrips();
  const [featured, ...rest] = upcomingTrips;

  const subtitle = featured
    ? `${upcomingTrips.length} upcoming ${upcomingTrips.length === 1 ? 'trip' : 'trips'}` +
      (daysUntil(featured.startDate) > 0 ? ` · next one in ${daysUntil(featured.startDate)} days` : '')
    : 'Plan your first adventure';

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
      <Screen>
        <View style={{ gap: Spacing.xs }}>
          <ThemedText variant="title">{greeting()}</ThemedText>
          <ThemedText variant="body" color="textSecondary">
            {subtitle}
          </ThemedText>
        </View>

        {featured ? (
          <>
            <Animated.View entering={FadeInDown.duration(400)} style={{ gap: Spacing.smd }}>
              <SectionHeader title="Next up" />
              <FeaturedTripCard trip={featured} />
            </Animated.View>

            {rest.length > 0 ? (
              <View style={{ gap: Spacing.smd }}>
                <SectionHeader title="Coming up" detail={`${rest.length} more`} />
                <View style={{ gap: Spacing.smd }}>
                  {rest.map((trip, index) => (
                    <Animated.View key={trip.id} entering={FadeInDown.delay(120 + index * 70).duration(400)}>
                      <TripCard trip={trip} />
                    </Animated.View>
                  ))}
                </View>
              </View>
            ) : null}
          </>
        ) : (
          <EmptyState
            icon="compass"
            title="No trips planned yet"
            message="Pick a destination and some dates, then fill your itinerary with things to do."
            actionLabel="Plan a trip"
            onAction={() => router.push('/new-trip')}
          />
        )}
      </Screen>
    </>
  );
}
