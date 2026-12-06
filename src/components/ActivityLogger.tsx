import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ActivityLogger({ counter, incrementCounter }: {
    counter: number,
    incrementCounter: () => void
}){
    return(
        <View style={styles.square}>
            <Text>LOGGER</Text>
            <Text>Logged today: {counter}</Text>
            <Pressable onPress={incrementCounter}><Text>Log</Text></Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    square: {
        width: 120,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        shadowColor: 'black',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.08,
        shadowRadius: 12,
    }
})