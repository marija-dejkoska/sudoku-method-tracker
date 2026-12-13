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
        updateTarget
    } = useGoals();

    const today = new Date().toLocaleDateString('en-CA');
    const counter = counters[id]?.[today] ?? 0;
    const target = targets[id] ?? 1;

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
                    onPress={() => updateTarget(id, Math.max(1, target - 1))}
                >
                    <Text style={styles.buttonText}>−</Text>
                </Pressable>

                <Text style={styles.text}>
                    Daily target: {target}
                </Text>

                <Pressable
                    style={styles.button}
                    onPress={() => updateTarget(id, target + 1)}
                >
                    <Text style={styles.buttonText}>+</Text>
                </Pressable>
            </View>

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
});