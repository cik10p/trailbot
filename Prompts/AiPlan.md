# Trailbot – Development Plan

## Context
Trailbot is a beautiful, offline-first travel planner for iOS and Android, built with Expo, React Native, TypeScript and Expo Router. There is no backend or auth. All data lives on-device. The repo is currently empty (only `Prompts/Plan.md`), so this is a greenfield build. This document is the plan only; nothing is implemented yet.

## Key decisions (beginner-friendly defaults)
- **Scaffold**: `npx create-expo-app@latest` (TypeScript + Expo Router template), then strip the demo content.
- **State**: React Context + `useReducer` (no extra library to learn). Zustand is a possible later swap.
- **Persistence**: `@react-native-async-storage/async-storage`, one JSON key (`trailbot:trips:v1`) with a version suffix for future migrations.
- **Dates**: `@react-native-community/datetimepicker` plus small helpers; no date library at first.
- **IDs**: `expo-crypto` `randomUUID()`.
- **Styling**: plain `StyleSheet` plus a small theme file (colors, spacing, radius, typography), with light/dark support via `useColorScheme`.
- **Icons**: `@expo/vector-icons` (bundled with Expo).
- **Testing**: Jest (`jest-expo`) for pure logic, manual and simulator checks for UI.

## Data model
```ts
type Activity = { id: string; title: string; notes?: string; date?: string; completed: boolean };
type Trip = { id: string; destination: string; startDate: string; endDate: string; activities: Activity[]; createdAt: string };
```
Dates are stored as ISO strings.

## Folder structure
```
app/
  _layout.tsx            # root Stack + TripsProvider
  index.tsx              # Home: upcoming trips
  trip/new.tsx           # Create trip (modal)
  trip/[id].tsx          # Trip details + activities
src/
  types.ts
  theme.ts
  storage/tripStorage.ts # load/save JSON
  context/TripsContext.tsx # state, reducer, actions
  utils/dates.ts         # formatting, upcoming filter, validation
  components/            # TripCard, ActivityItem, EmptyState, Button, TextField, DateField
```

## Phases (each ends with a runnable, verifiable app)

1. **Setup**: scaffold the project, remove demo screens, add dependencies, create the folders, set up the git `.gitignore`, and confirm the app boots on the iOS and Android simulators.
2. **Foundation**: write `types.ts`, `theme.ts` and the basic UI components (Button, TextField, EmptyState).
3. **Storage and state**: write `tripStorage.ts` and `TripsContext` (actions: addTrip, deleteTrip, addActivity, toggleActivity, deleteActivity). Load on launch with a loading state. Add unit tests for the reducer and date helpers.
4. **Home screen**: list upcoming trips (end date ≥ today, sorted by start date) as attractive cards. Add an empty state and a floating "+" button.
5. **Create trip**: a modal form with destination, start and end date pickers, and validation (destination required, end ≥ start). On save, persist and navigate back.
6. **Trip details**: header with destination, dates and a progress summary (x of y done). Activity list, an add-activity input, tap to complete (strikethrough), swipe or long-press to delete, and delete trip.
7. **Polish**: consistent theme, dark mode, safe areas, keyboard handling (`KeyboardAvoidingView`), haptics, app icon and splash, accessibility labels.
8. **Verification and wrap-up**: full manual test pass on both platforms, relaunch persistence check, and a README with run instructions.

## Working with the AI agent and simulators
- Run `npx expo start`, then press `i` (iOS simulator; macOS only) or `a` (Android emulator). Note: iOS Simulator needs a Mac. On this Windows machine use the Android emulator (Android Studio) or Expo Go on a physical device for iOS checks.
- Work in small steps: one phase per prompt, run the app after each, and commit at the end of each phase.
- Use `npx tsc --noEmit` and `npx expo lint` after every change.

## Verification
- Unit tests: `npx jest` (reducer, date helpers, storage with a mocked AsyncStorage).
- Manual flow on Android emulator (and iOS where available): create trip → appears on Home → open it → add activities → complete one → force-close and relaunch → data persists → delete trip.
- Edge cases: empty state, end date before start date, very long destination names, past trips are excluded from Home.

## Out of scope (for later)
Backend, auth, sync, maps, AI itinerary suggestions, notifications, photos.
