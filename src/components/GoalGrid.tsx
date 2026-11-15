import { StyleSheet, View } from 'react-native';
import GoalCell from './GoalCell';

export default function GoalGrid() {
  const cellSize = 36;
  const gridSize = cellSize * 9;

  return (
    <View style={styles.wrapper}>
      <View style={[styles.corner, styles.topLeft]} />
      <View style={[styles.corner, styles.topRight]} />
      <View style={[styles.corner, styles.bottomLeft]} />
      <View style={[styles.corner, styles.bottomRight]} />

      <View style={[styles.grid, { width: gridSize, height: gridSize }]}>
        {Array.from({ length: 81 }, (_, i) => (
          <GoalCell
            key={i}
            row={Math.floor(i / 9)}
            col={i % 9}
            size={cellSize}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'center',
    position: 'relative',
    padding: 10,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#FFFFFF',
  },

  corner: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderColor: '#4C63FF',
    zIndex: 2,
  },

  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },

  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },
});