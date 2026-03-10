import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Publicacao } from './Publicacao';

export default function RootLayout() {

  const publicacoes = [
    {
      nomePublicador:"Henrique",
      fotoPrincipal: require("C:\\Users\\Unicesumar\\Desktop\\react\\myInstagram\\bolsonaroImage.png"),
      descricao:"Publi 1",
      dataPublicacao:"01/02/2025"
    }
  ]

  return (
    <SafeAreaView>
      <View style={styles.feed}>
        {publicacoes.map((publicao) => (
          <Publicacao
            nomePublicador={publicao.nomePublicador}
            fotoPrincipal={publicao.fotoPrincipal}
            descricao={publicao.descricao}
            dataPublicacao={publicao.dataPublicacao}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  feed: {
    marginHorizontal: 8
  }
})
