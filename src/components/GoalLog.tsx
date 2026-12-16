import { ScrollView, StyleSheet, View } from 'react-native';
import { useGoals } from '../context/GoalContext';
import LogCell from './LogCell';

export default function GoalLog({ id }: { id: string }) {
    const { counters, targets, frequencies } = useGoals();

    const goalHistory = counters[id] ?? {};
    const target = targets[id] ?? 1;
    const frequency = frequencies[id] ?? 'daily';

    function getDate(week: number, day: number) {
        const date = new Date();

        date.setDate(date.getDate() - 363 + week * 7 + day);
        date.setHours(0, 0, 0, 0);

        return date;
    }

    function getPeriodStart(date: Date) {
        const start = new Date(date);

        if (frequency === 'weekly') {
            const day = start.getDay();
            start.setDate(start.getDate() - ((day + 6) % 7));
        }

        if (frequency === 'monthly') {
            start.setDate(1);
        }

        if (frequency === 'yearly') {
            start.setMonth(0, 1);
        }

        return start;
    }

    function getProgressCount(date: Date) {
        const dateKey = date.toLocaleDateString('en-CA');
        const dailyCount = goalHistory[dateKey] ?? 0;

        if (dailyCount === 0) {
            return 0;
        }

        const start = getPeriodStart(date);

        let total = 0;

        for (
            const current = new Date(start);
            current <= date;
            current.setDate(current.getDate() + 1)
        ) {
            const key = current.toLocaleDateString('en-CA');

            total += goalHistory[key] ?? 0;
        }

        return total;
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
                                const count = getProgressCount(date);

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