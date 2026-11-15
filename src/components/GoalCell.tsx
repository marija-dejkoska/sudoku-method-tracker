import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

type GoalCellProps = {row: number; col: number; }
export default function GoalCell({ row, col }: GoalCellProps) {
    const router = useRouter();

    return (
        <LinearGradient
            colors={['white', 'white']}
            style={styles.gradientBorder}
        >
            <Pressable
                style={[
                    styles.cell,
                    row % 3 === 0 && styles.topBorder,
                    col % 3 === 0 && styles.leftBorder,
                    row === 8 && styles.bottomBorder,
                    col === 8 && styles.rightBorder,
                    row % 3 === 1 && col % 3 === 1 && styles.centerCell,
                    
                ]}
                onPress={() => router.push(`/goal/${row}-${col}`)}
            />
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    cell: {
        width: '100%',
        height: '100%',
        backgroundColor: 'black',
        borderWidth: 0,
        borderColor: 'black',
    },

    gradientBorder: {
        width: '11.1111%',
        height: '11.1111%',
        padding: 1.5,
    },

    bgRed: {
        backgroundColor: 'red',
    },

    bgDarkGray: {
        backgroundColor: 'darkgray',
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
        backgroundColor: '',
    },

    
});