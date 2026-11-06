import GoalGrid from '@/components/GoalGrid';
import { StyleSheet, Text, View } from 'react-native';
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>My Goals</Text>
      </View>
      <GoalGrid />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 390,
    height: 844,
    alignSelf: 'center',
    backgroundColor: '#FAF8F5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  titleContainer: {
    alignSelf: 'center',
  },

  title: {
    fontFamily: 'System',
    paddingBottom: '80%',
    fontWeight: '400',
    fontSize: 20,
  },
});