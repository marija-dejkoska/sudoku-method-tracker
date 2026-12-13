import { ScrollView, StyleSheet, View } from 'react-native';
import { useGoals } from '../context/GoalContext';
import LogCell from './LogCell';

export default function GoalLog({ id }: { id: string }) {
    const { counters, targets } = useGoals();

    const goalHistory = counters[id] ?? {};
    const target = targets[id] ?? 1;

    function getDate(week: number, day: number) {
        const date = new Date();

        date.setDate(date.getDate() - 363 + week * 7 + day);

        return date.toLocaleDateString('en-CA');
    }

    return (
        <View style={styles.wrapper}>
            <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    ref={ref => {
        ref?.scrollToEnd({ animated: false });
    }}
>
                <View style={styles.container}>
                    {Array.from({ length: 52 }, (_, week) => (
                        <View key={week} style={styles.week}>
                            {Array.from({ length: 7 }, (_, day) => {
                                const date = getDate(week, day);
                                const count = goalHistory[date] ?? 0;

                                return (
                                    <LogCell
                                        key={day}
                                        count={count}
                                        target={target}
                                    />
                                );
                            })}
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 15,
    },
    container: {
        flexDirection: 'row',
        gap: 3,
    },
    week: {
        flexDirection: 'column',
        gap: 3,
    },
});