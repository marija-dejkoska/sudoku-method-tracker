import { StyleSheet, View } from "react-native";

export default function LogCell() {
    return (
        <View style={styles.square}/>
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