import { StyleSheet, View } from 'react-native';

type LogCellProps = {
    count: number;
    target: number;
};

export default function LogCell({ count, target }: LogCellProps) {
    const progress = Math.min(count / target, 1);

    const color = count === 0
        ? '#E5E5E5'
        : `rgba(76, 175, 80, ${progress})`;

    return (
        <View
            style={[
                styles.cell,
                { backgroundColor: color }
            ]}
        />
    );
}

const styles = StyleSheet.create({
    cell: {
        width: 10,
        height: 10,
        borderRadius: 2,
    },
});