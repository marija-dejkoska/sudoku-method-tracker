import { StyleSheet, View } from 'react-native';
import GoalCell from './GoalCell';

export default function GoalGrid() {
    return (
        <View style={styles.grid}>
            {Array.from({ length: 81 }, (_, i) => (
                <GoalCell 
                key={i}
                row={Math.floor(i/9)}
                col={i%9} 
                />
            ))}
        </View>
    )
}

    const styles = StyleSheet.create({
        grid: {
            width: 360,
            height: 360,
            flexDirection: 'row',
            flexWrap: 'wrap',
            
        },


    });
