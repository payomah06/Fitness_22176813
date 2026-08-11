# Pump House — Workout List & Details (DCIT 324, Assignment 2)

React Native (Expo) app built from the [Free Fitness App UI Kit](https://www.figma.com/community/file/1091263687486055207/free-fitness-app-ui-kit)
reference design. Focus: reusable components driven by props, and
interactive elements driven by state.

## Getting started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS), or
press `w` to run in a browser.

## Project structure

```
App.js                            Stack navigator (WorkoutList -> WorkoutDetails)
src/
  components/
    WorkoutCard.js                Reusable card — image/title/duration/calories via props,
                                   favourite toggle owns its own state
  screens/
    WorkoutListScreen.js          Maps over workouts.js, renders 7 WorkoutCards
    WorkoutDetailsScreen.js       Reads workout via route.params, Start/Completed toggle
  data/
    workouts.js                   Sample workout data array
  theme/
    colors.js                     Shared flat colour palette
assets/                           App icon / splash placeholders
```

## How this meets the assignment brief

1. **Expo project** — set up with `expo` + `@react-navigation/native-stack`.
2. **Reusable card component** — `WorkoutCard` takes `image`, `title`,
   `duration`, `calories`, `category` as props; nothing is hard-coded per card.
3. **List screen with 6+ cards** — `WorkoutListScreen` renders a `FlatList`
   that maps over `workouts.js` (7 entries) using `WorkoutCard`.
4. **Per-card favourite state** — each `WorkoutCard` holds its own
   `useState` for `isFavourite`, so tapping the heart on one card never
   affects another.
5. **Stack navigation + route params** — tapping a card calls
   `navigation.navigate('WorkoutDetails', { workout: item })`; the details
   screen reads it back via `route.params.workout`.
6. **Start Workout / Completed toggle** — `WorkoutDetailsScreen` holds an
   `isCompleted` state that flips the button's label, icon and colour.
7. **Flat, simple styling** — solid colours, `@expo/vector-icons`
   (Ionicons) only, no illustrations or gradients, matching the brief.

## Notes / things you may want to adjust

- Workout photos are pulled from Unsplash by URL (`src/data/workouts.js`)
  so the project runs without bundling image assets. If you'd rather ship
  fully offline, drop your own images into `assets/workouts/` and swap
  each `image:` string for a `require('../../assets/workouts/xxx.png')`.
- `app.json` ships with simple generated placeholder icons in `assets/` —
  swap them for your own branding if you want.
- Colours live in one place (`src/theme/colors.js`) if you want to retheme.

## Submission

```bash
git init
git add .
git commit -m "Assignment 2: workout list & details"
git remote add origin <your-repo-url>
git push -u origin main
```

Then on GitHub: **Code → Download ZIP**, and submit that ZIP on Sakai.
