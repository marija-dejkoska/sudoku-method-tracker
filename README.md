# MyGoals

A Sudoku-inspired goal tracker for Expo SDK 58, React Native, and Expo Router.

## Run locally

From the project folder (Node 24+ recommended):

```sh
npm ci
npx expo start --web
```

Use `npx expo start` for a supported Expo Go or native development workflow.

## How to use

- The 9×9 grid contains nine 3×3 sections. Each center is the core goal; its eight surrounding cells are related activities.
- Tap a cell to preview its name and quick log. Tap the same cell again to open its detail page.
- Hold a cell to edit the name, target, and daily/weekly/monthly/yearly frequency. Hold a center to also change its section's color.
- Quick Log adds one activity today. A goal page also lets you subtract a log or select any available past day from its 52-week calendar.
- Weeks start Monday. Month/year targets use calendar periods. Individual cells fill according to their current period's completion; a whole section fills when all nine of its cells reach their respective targets.
- The core goal detail includes links to all eight related activities.
- All names, targets, colors, and logs are stored in React context during the running session only. Reloading or closing the app resets them. No backend, account, or persistent storage is used.

## Validation

```sh
npm run lint
npx tsc --noEmit
npm test
npx expo export --platform web
```

The original ASCII panther's 23 frames are included unchanged.
