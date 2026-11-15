import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, View, type ViewStyle } from 'react-native';

// Exact original artwork, exported frame-by-frame from the supplied GIF.
const FRAMES = [
  require('./assets/text-wave/frame-00.png'),
  require('./assets/text-wave/frame-01.png'),
  require('./assets/text-wave/frame-02.png'),
  require('./assets/text-wave/frame-03.png'),
  require('./assets/text-wave/frame-04.png'),
  require('./assets/text-wave/frame-05.png'),
  require('./assets/text-wave/frame-06.png'),
  require('./assets/text-wave/frame-07.png'),
  require('./assets/text-wave/frame-08.png'),
  require('./assets/text-wave/frame-09.png'),
  require('./assets/text-wave/frame-10.png'),
  require('./assets/text-wave/frame-11.png'),
  require('./assets/text-wave/frame-12.png'),
  require('./assets/text-wave/frame-13.png'),
  require('./assets/text-wave/frame-14.png'),
  require('./assets/text-wave/frame-15.png'),
  require('./assets/text-wave/frame-16.png'),
  require('./assets/text-wave/frame-17.png'),
  require('./assets/text-wave/frame-18.png'),
  require('./assets/text-wave/frame-19.png'),
  require('./assets/text-wave/frame-20.png'),
  require('./assets/text-wave/frame-21.png'),
  require('./assets/text-wave/frame-22.png'),
];
const FRAME_DURATION_MS = 40; // Original GIF: 25 frames/second
const TOTAL_DURATION_MS = FRAMES.length * FRAME_DURATION_MS;

export default function TextWave({ style }: { style?: ViewStyle }) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    let requestId: number;
    let startTime: number | null = null;
    let active = true;

    const animate = (timestamp: number) => {
      if (!active) return;
      if (startTime === null) startTime = timestamp;
      const elapsed = (timestamp - startTime) % TOTAL_DURATION_MS;
      const nextFrame = Math.floor(elapsed / FRAME_DURATION_MS);
      setFrameIndex(previous => previous === nextFrame ? previous : nextFrame);
      requestId = requestAnimationFrame(animate);
    };

    requestId = requestAnimationFrame(animate);
    return () => {
      active = false;
      cancelAnimationFrame(requestId);
    };
  }, []);

  return (
    <View style={[styles.container, style]}>
      <Image
        source={FRAMES[frameIndex]}
        resizeMode="contain"
        style={styles.image}
        fadeDuration={0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', aspectRatio: 688 / 472, backgroundColor: '#FFFFFF' },
  image: { width: '100%', height: '100%' },
});
