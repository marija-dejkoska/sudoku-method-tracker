import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useGoals, type Frequency } from '../context/GoalContext';

type GoalCellProps = {
  row: number;
  col: number;
  size: number;
};

type Period = 'Day' | 'Week' | 'Month' | 'Year';

const periodMap: Record<Period, Frequency> = {
  Day: 'daily',
  Week: 'weekly',
  Month: 'monthly',
  Year: 'yearly',
};

const reversePeriodMap: Record<Frequency, Period> = {
  daily: 'Day',
  weekly: 'Week',
  monthly: 'Month',
  yearly: 'Year',
};

export default function GoalCell({ row, col, size }: GoalCellProps) {
  const router = useRouter();
  const id = `${row}-${col}`;

  const {
    targets,
    frequencies,
    updateTarget,
    updateFrequency,
  } = useGoals();

  const [modalVisible, setModalVisible] = useState(false);
  const [goalName, setGoalName] = useState("");
  const [frequency, setFrequency] = useState(1);
  const [period, setPeriod] = useState<Period>('Day');

  const periods: Period[] = ['Day', 'Week', 'Month', 'Year'];

  const sectionNumber =
    Math.floor(row / 3) * 3 + Math.floor(col / 3) + 1;

  const isTintedSection = [1, 3, 5, 7, 9].includes(sectionNumber);
  const isCenter = row % 3 === 1 && col % 3 === 1;

  function openModal() {
    setFrequency(targets[id] ?? 1);
    setPeriod(reversePeriodMap[frequencies[id] ?? 'daily']);
    setModalVisible(true);
  }

  function saveChanges() {
    updateTarget(id, frequency);
    updateFrequency(id, periodMap[period]);
    setModalVisible(false);
  }

  return (
    <>
      <Pressable
        onPress={() => {
          router.push({
            pathname: '/goal/[id]',
            params: {
              id: id,
              name: goalName,
              frequency: (targets[id] ?? 1).toString(),
              period: reversePeriodMap[frequencies[id] ?? 'daily'],
            },
          });
        }}

        onLongPress={openModal}
        delayLongPress={500}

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

            borderTopWidth: row % 3 === 0 ? 1.5 : 0.5,
            borderLeftWidth: col % 3 === 0 ? 1.5 : 0.5,
            borderRightWidth: col % 3 === 2 ? 1.5 : 0.5,
            borderBottomWidth: row % 3 === 2 ? 1.5 : 0.5,
          },
          pressed && styles.pressedCell,
        ]}
      />

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            <Text style={styles.title}>
              Customize goal
            </Text>

            <Text style={styles.subtitle}>
              Make it part of your routine.
            </Text>

            <Text style={styles.label}>
              GOAL NAME
            </Text>

            <TextInput
              placeholder="Enter goal name"
              placeholderTextColor="#999"
              value={goalName}
              onChangeText={setGoalName}
              style={styles.nameInput}
            />

            <Text style={styles.label}>
              FREQUENCY
            </Text>

            <View style={styles.frequencyContainer}>

              <Pressable
                style={styles.counterButton}
                onPress={() =>
                  setFrequency(prev => Math.max(1, prev - 1))
                }
              >
                <Text style={styles.counterButtonText}>−</Text>
              </Pressable>

              <View style={styles.frequencyValue}>
                <Text style={styles.frequencyNumber}>
                  {frequency}
                </Text>

                <Text style={styles.frequencyUnit}>
                  {frequency === 1 ? 'time' : 'times'}
                </Text>
              </View>

              <Pressable
                style={styles.counterButton}
                onPress={() =>
                  setFrequency(prev => prev + 1)
                }
              >
                <Text style={styles.counterButtonText}>+</Text>
              </Pressable>

            </View>

            <Text style={styles.label}>
              REPEAT EVERY
            </Text>

            <View style={styles.periodContainer}>
              {periods.map(item => (
                <Pressable
                  key={item}
                  onPress={() => setPeriod(item)}
                  style={[
                    styles.periodButton,
                    period === item && styles.selectedPeriod,
                  ]}
                >
                  <Text style={[
                    styles.periodText,
                    period === item && styles.selectedPeriodText,
                  ]}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.summary}>
              {frequency} {frequency === 1 ? 'time' : 'times'}
              {' per '}{period.toLowerCase()}
            </Text>

            <Pressable
              style={styles.saveButton}
              onPress={saveChanges}
            >
              <Text style={styles.saveButtonText}>
                Save changes
              </Text>
            </Pressable>

          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  cell: {
    borderColor: '#151515',
  },

  pressedCell: {
    backgroundColor: '#C9D4FF',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 20, 40, 0.35)',
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    padding: 26,
    borderRadius: 20,
    width: '85%',
    maxWidth: 380,
    shadowColor: '#151515',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },

  title: {
    fontSize: 23,
    fontWeight: '600',
    color: '#151515',
  },

  subtitle: {
    fontSize: 13,
    color: '#9295A3',
    marginTop: 5,
    marginBottom: 26,
  },

  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.2,
    color: '#777B8D',
    marginBottom: 10,
  },

  nameInput: {
    borderWidth: 1,
    borderColor: '#E0E3EE',
    backgroundColor: '#FAFAFD',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: '#151515',
    marginBottom: 24,
  },

  frequencyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F5F6FC',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },

  counterButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  counterButtonText: {
    fontSize: 24,
    color: '#4C63FF',
    fontWeight: '500',
  },

  frequencyValue: {
    alignItems: 'center',
  },

  frequencyNumber: {
    fontSize: 30,
    fontWeight: '600',
    color: '#151515',
  },

  frequencyUnit: {
    fontSize: 12,
    color: '#9295A3',
  },

  periodContainer: {
    flexDirection: 'row',
    gap: 6,
  },

  periodButton: {
    flex: 1,
    backgroundColor: '#EEF2FF',
    borderRadius: 9,
    paddingVertical: 12,
    alignItems: 'center',
  },

  selectedPeriod: {
    backgroundColor: '#4C63FF',
  },

  periodText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#4C63FF',
  },

  selectedPeriodText: {
    color: '#FFFFFF',
  },

  summary: {
    textAlign: 'center',
    fontSize: 13,
    color: '#777B8D',
    marginVertical: 20,
  },

  saveButton: {
    backgroundColor: '#4C63FF',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});