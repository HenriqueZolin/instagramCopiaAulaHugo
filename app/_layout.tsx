import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Publicacao } from './Publicacao';

export default function RootLayout() {

  const publicacoes = [
    {
      fotoPerfil:require("./../bolsonaroImage.png"),
      nomePublicador:"Henrique",
      fotoPrincipal: require("./../bolsonaroImage.png"),
      descricao:"Publi 1",
      dataPublicacao:"01/02/2025"
    }
  ]

  return (
    <ScrollView>
      <View style={styles.feed}>
        {publicacoes.map((publicao) => (
          <Publicacao
            fotoPerfil={publicao.fotoPerfil}
            nomePublicador={publicao.nomePublicador}
            fotoPrincipal={publicao.fotoPrincipal}
            descricao={publicao.descricao}
            dataPublicacao={publicao.dataPublicacao}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  feed:{

  }
})
