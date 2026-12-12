import ActivityLogger from '@/components/ActivityLogger';
import GoalLog from '@/components/GoalLog';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
export default function GoalPage() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [counter, setCounter] = useState(0);

    function incrementCounter(){
        setCounter(prev => prev+1);
    }

    return (
        <View style={{
            flex: 1,
            backgroundColor: 'white',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            {id && <GoalLog id={id} counter={counter}/>}
            <ActivityLogger counter={counter} incrementCounter={incrementCounter}/>
        </View>
    );
}