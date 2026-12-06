import { StyleSheet, View } from 'react-native';
import LogCell from './LogCell';

export default function GoalLog({ id }: {id: string} ) {
  return (
    <View style={styles.log}>
      {Array.from({ length: 52 }, (_, week) => (
        <View key={week} style={styles.week}>
          {Array.from({ length: 7 }, (_, day) => (
            <LogCell key={day} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  log: {
    flexDirection: 'row',
    gap: 3,
  },
  week: {
    flexDirection: 'column',
    gap: 3,
  },
});