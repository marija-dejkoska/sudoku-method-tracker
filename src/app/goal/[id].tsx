import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function GoalPage() {
    const { id } = useLocalSearchParams();

    return (
        <View style={{
            flex: 1,
            backgroundColor: 'white',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <Text style={{ color: 'black', fontSize: 24 }}>
                Goal ID: {id}
            </Text>
        </View>
    );
}