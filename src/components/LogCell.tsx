import { StyleSheet, View } from "react-native";

export default function LogCell({ date, counter}: { date: Date; counter: number }) {
    return (
        <View style={[
            styles.square,
            { backgroundColor: counter > 0 ? 'green' : 'lightgray' }
        ]}/>
    )
}

const styles = StyleSheet.create({
    square: {
        width: 10,
        height: 10,
        borderRadius: 2,
        backgroundColor: 'lightgray',
    }
})