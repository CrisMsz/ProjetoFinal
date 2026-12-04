import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inicio() {
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "🐉 Bestiário" }} />

      <View style={styles.cabecalho}>
        <View style={styles.imagemAvatar}>
          <Image
            source={require("./iconeLobo.jpg")}
            style={styles.imagemAvatar}
          />
        </View>
        <View>
          <Text style={styles.saudacao}>Olá, Bruxo</Text>
          <Text style={styles.subtitulo}>Registros desde Velen a Toussaint</Text>
        </View>
      </View>

      <View style={styles.cartao}>
        <Text style={styles.cartaoTitulo}>Bestiário da Escola do Lobo</Text>
        <Text style={styles.detalhe}>
          Registre fraquezas e o nível de perigo de cada criatura.
        </Text>
        <Link href="/bestiario" style={styles.link}>
          🐺 Abrir Bestiário →
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#0E131A", // Ardósia profunda (Skellige)
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 24,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#161E29",
    borderWidth: 2,
    borderColor: "#D4AF37",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  imagemAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    resizeMode: "cover",
  },
  saudacao: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#F2E8D5", // Pergaminho claro
  },
  subtitulo: {
    fontSize: 14,
    color: "#94A3B8", // Prata fria (Skellige)
    marginTop: 2,
  },
  cartao: {
    backgroundColor: "#161E29",
    borderWidth: 1,
    borderColor: "#2C3A4E",
    borderLeftWidth: 4,
    borderLeftColor: "#D4AF37",
    borderRadius: 12,
    padding: 18,
    marginBottom: 12,
    gap: 8,
  },
  cartaoTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#D4AF37",
  },
  detalhe: {
    fontSize: 14,
    color: "#CBD5E1",
    lineHeight: 20,
  },
  link: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#F2E8D5",
    backgroundColor: "#6E1D2A", // Vinho real de Toussaint
    borderWidth: 1,
    borderColor: "#D4AF37",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    textAlign: "center",
    marginTop: 8,
    overflow: "hidden",
  },
});