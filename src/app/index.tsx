import GoalGrid from '@/components/GoalGrid';
import { StyleSheet, Text, View } from 'react-native';
import TextWave from '../components/ExactTextWaveExpo/TextWave';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.systemTag}>
          <View style={styles.systemDot} />
          <Text style={styles.systemText}>MY GOALS / SYSTEM 01</Text>
        </View>

        <View style={styles.miniBadge}>
          <Text style={styles.miniBadgeText}>09×09</Text>
        </View>
      </View>

      <View style={styles.hero}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>SUDOKU</Text>
          <Text style={styles.title}>GOALS</Text>
          <View style={styles.blueUnderline} />
        </View>

        <View style={styles.metaBlock}>
          <Text style={styles.metaText}>09 CORE BLOCKS</Text>
          <Text style={styles.metaText}>81 MICRO STEPS</Text>
          <Text style={styles.metaText}>TRACK / BUILD / GROW</Text>

          <View style={styles.swatchRow}>
            <View style={[styles.swatch, { backgroundColor: '#4C63FF' }]} />
            <View style={[styles.swatch, { backgroundColor: '#EEF2FF' }]} />
            <View style={[styles.swatch, { backgroundColor: '#151515' }]} />
          </View>
        </View>
      </View>

      <View style={styles.gridArea}>
        <GoalGrid />
      </View>

      <View style={styles.decorationLeft} />
      <View style={styles.decorationRight} />

      <View style={styles.animationArea}>
        <View style={styles.animationAccentSquare} />
        <View style={styles.animationAccentLine} />
        <TextWave style={styles.animation} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 210,
    overflow: 'hidden',
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  systemTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  systemDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4C63FF',
    marginRight: 8,
  },

  systemText: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: '#151515',
    letterSpacing: 1,
  },

  miniBadge: {
    borderWidth: 1,
    borderColor: '#4C63FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  miniBadgeText: {
    fontFamily: 'monospace',
    fontSize: 9,
    color: '#4C63FF',
  },

  hero: {
    marginTop: 26,
    marginBottom: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  titleBlock: {
    position: 'relative',
  },

  title: {
    fontFamily: 'monospace',
    fontSize: 44,
    lineHeight: 44,
    fontWeight: '900',
    color: '#151515',
    letterSpacing: -2,
  },

  blueUnderline: {
    width: 68,
    height: 6,
    backgroundColor: '#4C63FF',
    marginTop: 10,
  },

  metaBlock: {
    alignItems: 'flex-end',
    marginTop: 6,
  },

  metaText: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: '#666666',
    marginBottom: 4,
  },

  swatchRow: {
    flexDirection: 'row',
    marginTop: 10,
  },

  swatch: {
    width: 14,
    height: 14,
    marginLeft: 6,
  },

  gridArea: {
    alignItems: 'center',
    zIndex: 2,
  },

  decorationLeft: {
    position: 'absolute',
    top: 145,
    left: 12,
    width: 2,
    height: 80,
    backgroundColor: '#EEF2FF',
  },

  decorationRight: {
    position: 'absolute',
    top: 170,
    right: 12,
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: '#4C63FF',
  },

  animationArea: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    height: 210,
    justifyContent: 'flex-end',
    alignItems: 'flex-end', // changed from 'center'
    backgroundColor: '#FFFFFF',
  },

  animationAccentSquare: {
    position: 'absolute',
    left: 28,
    bottom: 46,
    width: 18,
    height: 18,
    backgroundColor: '#4C63FF',
    opacity: 0.9,
  },

  animationAccentLine: {
    position: 'absolute',
    right: 34,
    bottom: 150,
    width: 52,
    height: 2,
    backgroundColor: '#4C63FF',
  },

  animation: {
    width: 315,
  },
});