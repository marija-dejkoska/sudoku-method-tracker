import { useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import ActivityLogger from '../../components/ActivityLogger';
import GoalLog from '../../components/GoalLog';
import { useGoals } from '../../context/GoalContext';

export default function GoalPage() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const {
        counters,
        incrementCounter,
        targets,
        updateTarget,
        frequencies,
    } = useGoals();

    const now = new Date();
    const today = now.toLocaleDateString('en-CA');

    const counter = counters[id]?.[today] ?? 0;
    const target = targets[id] ?? 1;
    const frequency = frequencies[id] ?? 'daily';

    const start = new Date(now);
    start.setHours(0, 0, 0, 0);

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

    let periodCounter = 0;

    for (
        const date = new Date(start);
        date <= now;
        date.setDate(date.getDate() + 1)
    ) {
        const dateKey = date.toLocaleDateString('en-CA');
        periodCounter += counters[id]?.[dateKey] ?? 0;
    }

    const progress = Math.min(periodCounter / target, 1);

    const frequencyLabel =
        frequency.charAt(0).toUpperCase() + frequency.slice(1);

    return (
        <View style={styles.container}>

            {id && <GoalLog id={id} />}

            <ActivityLogger
                counter={counter}
                incrementCounter={() => incrementCounter(id)}
            />

            <View style={styles.targetContainer}>
                <Pressable
                    style={styles.button}
                    onPress={() =>
                        updateTarget(id, Math.max(1, target - 1))
                    }
                >
                    <Text style={styles.buttonText}>−</Text>
                </Pressable>

                <Text style={styles.text}>
                    {frequencyLabel} target: {target}
                </Text>

                <Pressable
                    style={styles.button}
                    onPress={() => updateTarget(id, target + 1)}
                >
                    <Text style={styles.buttonText}>+</Text>
                </Pressable>
            </View>

            <Text style={styles.text}>
                {frequencyLabel} progress: {periodCounter}/{target}
            </Text>

            <View style={styles.progressBar}>
                <View
                    style={[
                        styles.progressFill,
                        { width: `${progress * 100}%` },
                    ]}
                />
            </View>

            <Text style={styles.text}>
                {Math.round(progress * 100)}% completed
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F8',
        padding: 20,
        alignItems: 'center',
        gap: 20,
    },

    targetContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 15,
    },

    button: {
        backgroundColor: '#E8E8E8',
        width: 35,
        height: 35,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },

    buttonText: {
        color: '#222222',
        fontSize: 20,
    },

    text: {
        color: '#222222',
        fontSize: 15,
    },

    progressBar: {
        width: '80%',
        height: 12,
        backgroundColor: '#E8E8E8',
        borderRadius: 6,
        overflow: 'hidden',
    },

    progressFill: {
        height: '100%',
        backgroundColor: '#4C63FF',
        borderRadius: 6,
    },
});