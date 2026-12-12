import { StyleSheet, View } from 'react-native';
import LogCell from './LogCell';

export default function GoalLog({ id, counter }: { id: string; counter: number } ) {
  const today = new Date(); // todays date
  const startDate = new Date(today.getFullYear(), 0, 1); // Jan 1st of the current year
  
  startDate.setDate(
    startDate.getDate() - (startDate.getDay() + 6)%7
  );


  return (
    <View style={styles.log}>
      {Array.from({ length: 53 }, (_, week) => (
        <View key={week} style={styles.week}>
          {Array.from({ length: 7 }, (_, day) => {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + week * 7 + day);
            //console.log(date.toDateString(), today.toDateString());
            const isToday = date.toDateString() === today.toDateString();
            /* if (isToday) {
              console.log("Today's counter:", counter);
            } */
            return (
              <LogCell 
                key={day}
                date={date}
                counter={isToday ? counter : 0}
              />
            );
          })}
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