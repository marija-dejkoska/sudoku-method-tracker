import GoalGrid from '@/components/GoalGrid';
import { StyleSheet, Text, View } from 'react-native';
import TextWave from '../components/ExactTextWaveExpo/TextWave';
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>My Goals</Text>
      </View>
      <GoalGrid />
      
        <TextWave style={styles.animation}/>
      
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 390,
    height: 844,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  titleContainer: {
    alignSelf: 'center',
  },

  animation: {
    width: 250,
    position: 'absolute',
    bottom: 0,
    right: 0,
  },

  title: {
    fontFamily: 'System',
    paddingBottom: '80%',
    fontWeight: '400',
    fontSize: 20,
    color: 'black',
  },
});