import { Image, StyleSheet, Text, View } from "react-native";

export function Publicacao({ nomePublicador, fotoPrincipal, descricao, dataPublicacao, }) {
    return (
        <View style={styles.publicacao}>
            <View style={styles.cabecalho}>
                <Text style={styles.fotoPerfil}>Imagem</Text>
                <Text style={styles.nomePublicador}>{nomePublicador}</Text>
            </View>
            <View style={styles.fotoPublicacao}>
                <Image
                    source={fotoPrincipal}
                    style={styles.fotoPrincipal}
                    resizeMode="cover"
                />
            </View>
            <Text style={styles.descricao}>{descricao}</Text>
            <Text style={styles.dataPublicacao}>{dataPublicacao}</Text>
        </View>

    )
}


const styles = StyleSheet.create({
    publicacao: {
        marginTop: 30
    },

    cabecalho: {
        marginBottom: 5,
        flexDirection:"row"
    },

    fotoPerfil: {
        marginHorizontal:8
    },

    nomePublicador: {
        fontSize: 18,
        fontWeight: 600,
    },

    fotoPublicacao:{

    },

    fotoPrincipal:{

    },

    dataPublicacao: {
        fontSize: 12
    },
    descricao: {
        marginTop:10
    }

})


// export function BotaoBla() {
//     return (
//         <>
//             <Text>Isso é um botaozin ruim</Text>
//         </>

//     )
// }