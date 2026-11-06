import { useLocalSearchParams } from "expo-router";
import { Text, View } from 'react-native';
export default function GoalPage() {
    const { id } = useLocalSearchParams();

    return (
        <View>
            <Text>Goal ID: {id}</Text>
        </View>
    )
}