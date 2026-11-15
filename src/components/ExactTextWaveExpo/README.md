# Exact text-wave animation for Expo / React Native

This recreates the supplied 688 × 472 GIF **frame for frame**, preserving its typography and movement. It is an image-sequence animation, not a procedurally reconstructed typography engine.

1. Copy `TextWave.tsx` and the `assets/text-wave` directory into the same directory of your Expo project (or adjust the `require` paths).
2. In a screen, import `TextWave` from its location.
3. Render `<TextWave />`.

No extra packages are necessary. Original: 23 frames × 40 ms = 920 ms repeating loop. The component retains its aspect ratio, and its white background matches the GIF.
