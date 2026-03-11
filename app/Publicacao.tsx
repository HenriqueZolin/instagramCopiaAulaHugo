import { Image, StyleSheet, Text, View } from "react-native";

export function Publicacao({ fotoPerfil, nomePublicador, fotoPrincipal, descricao, dataPublicacao, }) {
    return (
        <View style={styles.publicacao}>
            <View style={styles.cabecalho}>
                <Image
                    source={fotoPerfil}
                    style={styles.fotoPerfil}
                />
                <Text style={styles.nomePublicador}>{nomePublicador}</Text>
            </View>
            <View style={styles.fotoPublicacao}>
                <Image
                    source={fotoPrincipal}
                    style={styles.fotoPrincipal}
                />
            </View>
            <View style={styles.observacoesPublicacao}>
                <View style={styles.descricaoCompleta}>
                    <Text style={styles.nomePublicador}>{nomePublicador}</Text>
                    <Text style={styles.descricao}>{descricao}</Text>
                </View>
                <Text style={styles.dataPublicacao}>{dataPublicacao}</Text>
            </View>

        </View>

    )
}


const styles = StyleSheet.create({
    publicacao: {
        marginTop: 30,
        width: "100%",
    },

    cabecalho: {
        marginBottom: 5,
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 8
    },

    fotoPerfil: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginHorizontal: 8
    },

    nomePublicador: {
        fontSize: 15,
        fontWeight: 600,
    },

    fotoPublicacao: {
        width: "100%",
        marginTop: 5
    },

    fotoPrincipal: {
        width: "100%",
        aspectRatio: 1
    },

    observacoesPublicacao: {
        marginHorizontal: 8
    },

    dataPublicacao: {
        fontSize: 10.5,
        color: "gray",
        marginTop:5
    },

    descricaoCompleta:{
        flexDirection: "row",
        marginTop: 10
    },

    descricao: {
        marginLeft:6
    }

})


// export function BotaoBla() {
//     return (
//         <>
//             <Text>Isso é um botaozin ruim</Text>
//         </>

//     )
// }