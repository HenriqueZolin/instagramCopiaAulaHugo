import { StyleSheet, Text, View } from "react-native";

export function Interacoes({ icone, quantInteracoes }) {
    return (
        <>
            <View style={styles.interacoes}>
                {icone}
                <Text>{quantInteracoes}</Text>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    interacoes: {
        marginHorizontal:8,
        flexDirection: "row",
        alignItems: "center",
    }
})