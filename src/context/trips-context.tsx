import { createContext, use, useMemo, useReducer, type ReactNode } from 'react';

import { createSampleTrips } from '@/data/sample-trips';
import type { Activity, Trip } from '@/types/trip';
import { daysUntil } from '@/utils/dates';

/**
 * In-memory trip store, seeded with sample data. Persistence (AsyncStorage) is
 * a later phase: it only needs to hydrate the reducer and save on change.
 */

type Action =
  | { type: 'add-trip'; trip: Trip }
  | { type: 'delete-trip'; tripId: string }
  | { type: 'add-activity'; tripId: string; activity: Activity }
  | { type: 'toggle-activity'; tripId: string; activityId: string }
  | { type: 'delete-activity'; tripId: string; activityId: string };

function updateTrip(trips: Trip[], tripId: string, update: (trip: Trip) => Trip): Trip[] {
  return trips.map((trip) => (trip.id === tripId ? update(trip) : trip));
}

export function tripsReducer(trips: Trip[], action: Action): Trip[] {
  switch (action.type) {
    case 'add-trip':
      return [...trips, action.trip];
    case 'delete-trip':
      return trips.filter((trip) => trip.id !== action.tripId);
    case 'add-activity':
      return updateTrip(trips, action.tripId, (trip) => ({
        ...trip,
        activities: [...trip.activities, action.activity],
      }));
    case 'toggle-activity':
      return updateTrip(trips, action.tripId, (trip) => ({
        ...trip,
        activities: trip.activities.map((a) =>
          a.id === action.activityId ? { ...a, completed: !a.completed } : a,
        ),
      }));
    case 'delete-activity':
      return updateTrip(trips, action.tripId, (trip) => ({
        ...trip,
        activities: trip.activities.filter((a) => a.id !== action.activityId),
      }));
  }
}

export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

type TripsContextValue = {
  /** Trips that have not finished yet, soonest first. */
  upcomingTrips: Trip[];
  getTrip: (id: string) => Trip | undefined;
  addTrip: (trip: Omit<Trip, 'id' | 'activities'>) => string;
  deleteTrip: (tripId: string) => void;
  addActivity: (tripId: string, title: string, time?: string) => void;
  toggleActivity: (tripId: string, activityId: string) => void;
  deleteActivity: (tripId: string, activityId: string) => void;
};

const TripsContext = createContext<TripsContextValue | null>(null);

export function TripsProvider({ children }: { children: ReactNode }) {
  const [trips, dispatch] = useReducer(tripsReducer, undefined, createSampleTrips);

  const value = useMemo<TripsContextValue>(
    () => ({
      upcomingTrips: trips
        .filter((trip) => daysUntil(trip.endDate) >= 0)
        .sort((a, b) => a.startDate.localeCompare(b.startDate)),
      getTrip: (id) => trips.find((trip) => trip.id === id),
      addTrip: (input) => {
        const id = createId();
        dispatch({ type: 'add-trip', trip: { ...input, id, activities: [] } });
        return id;
      },
      deleteTrip: (tripId) => dispatch({ type: 'delete-trip', tripId }),
      addActivity: (tripId, title, time) =>
        dispatch({
          type: 'add-activity',
          tripId,
          activity: { id: createId(), title, time, completed: false },
        }),
      toggleActivity: (tripId, activityId) => dispatch({ type: 'toggle-activity', tripId, activityId }),
      deleteActivity: (tripId, activityId) => dispatch({ type: 'delete-activity', tripId, activityId }),
    }),
    [trips],
  );

  return <TripsContext value={value}>{children}</TripsContext>;
}

export function useTrips(): TripsContextValue {
  const value = use(TripsContext);
  if (!value) throw new Error('useTrips must be used inside <TripsProvider>');
  return value;
}
