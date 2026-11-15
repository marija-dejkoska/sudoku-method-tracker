import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

type GoalCellProps = {
  row: number;
  col: number;
  size: number;
};

export default function GoalCell({ row, col, size }: GoalCellProps) {
  const router = useRouter();

  const sectionNumber =
    Math.floor(row / 3) * 3 + Math.floor(col / 3) + 1;

  const isTintedSection = [1, 3, 5, 7, 9].includes(sectionNumber);
  const isCenter = row % 3 === 1 && col % 3 === 1;

  return (
    <Pressable
      onPress={() => router.push(`/goal/${row}-${col}`)}
      style={({ pressed }) => [
        styles.cell,
        {
          width: size,
          height: size,
          backgroundColor: isCenter
            ? '#4C63FF'
            : isTintedSection
            ? '#EEF2FF'
            : '#FFFFFF',

          borderTopWidth: row === 0 ? 1.5 : row % 3 === 0 ? 1.5 : 0.5,
          borderLeftWidth: col === 0 ? 1.5 : col % 3 === 0 ? 1.5 : 0.5,
          borderRightWidth: col === 8 ? 1.5 : col % 3 === 2 ? 1.5 : 0.5,
          borderBottomWidth: row === 8 ? 1.5 : row % 3 === 2 ? 1.5 : 0.5,
        },
        pressed && styles.pressedCell,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  cell: {
    borderColor: '#151515',
  },

  pressedCell: {
    backgroundColor: '#C9D4FF',
  },
});