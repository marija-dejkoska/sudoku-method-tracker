import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

type GoalCellProps = {row: number; col: number; }
export default function GoalCell({ row, col }: GoalCellProps) {
    const router = useRouter();

    return <Pressable style={[
        styles.cell,
        row % 3 === 0 && styles.topBorder,
        col % 3 === 0 && styles.leftBorder,
        row === 8 && styles.bottomBorder,
        col === 8 && styles.rightBorder,
        row % 3 === 1 && col % 3 === 1 && styles.centerCell,
    ]} onPress={() => router.push(`/goal/${row}-${col}`)}/>;
}

const styles = StyleSheet.create({
    cell: {
        width: '11.1111%',
        height: '11.1111%',
        backgroundColor: '#E8E1D8',
        borderWidth: 0.5,
        borderColor: '#888',
    },

    bgRed: {
        backgroundColor: 'red',
    },

    topBorder: {
        borderTopWidth: 2,
    },

    leftBorder: {
        borderLeftWidth: 2,
    },

    bottomBorder: {
        borderBottomWidth: 2,
    },

    rightBorder: {
        borderRightWidth: 2,
    },

    centerCell: {
        backgroundColor: '#361D1352',
    },

    
});