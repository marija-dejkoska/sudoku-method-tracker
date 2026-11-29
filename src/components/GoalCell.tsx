import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type GoalCellProps = {
  row: number;
  col: number;
  size: number;
};

export default function GoalCell({ row, col, size }: GoalCellProps) {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [goalName, setGoalName]  = useState("");

  const sectionNumber =
    Math.floor(row / 3) * 3 + Math.floor(col / 3) + 1;

  const isTintedSection = [1, 3, 5, 7, 9].includes(sectionNumber);
  const isCenter = row % 3 === 1 && col % 3 === 1;

  return (
    <>
      <Pressable
        onPress={() => {
          router.push({
            pathname: '/goal/[id]',
            params: { id: `${row}-${col}` },
          });
        }}

        onLongPress={() => {
          if (isCenter) {
            setModalVisible(true);
          }
        }}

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

            borderTopWidth: row === 0 ? 1.5 : row % 3 === 0 ? 1.5 : 0.5,
            borderLeftWidth: col === 0 ? 1.5 : col % 3 === 0 ? 1.5 : 0.5,
            borderRightWidth: col === 8 ? 1.5 : col % 3 === 2 ? 1.5 : 0.5,
            borderBottomWidth: row === 8 ? 1.5 : row % 3 === 2 ? 1.5 : 0.5,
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
            <Text>Customize</Text>
            
            <TextInput 
            placeholder='enter goal name'
            placeholderTextColor='#999'
            value={goalName}
            onChangeText={setGoalName}
            style={styles.nameInput}
            />
            <Pressable onPress={() => setModalVisible(false)}>
              <Text style={styles.upperPadding}>Close</Text>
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

  upperPadding: {
    paddingTop: 20,
  },

  pressedCell: {
    backgroundColor: '#C9D4FF',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  modalContent: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 12,
    width: '80%',
    maxWidth: 400,
  },

  nameInput: {
    borderWidth: 1,
    borderColor: '#151515',
    borderRadius: 8,
    padding: 12,
    marginVertical: 10,
    fontSize: 16,
    color: "#151515",
  },

});