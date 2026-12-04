import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
    StyleSheet,
    Text,
    View,
    Button,
    Pressable,
    FlatList,
    TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack } from "expo-router";
import * as SQLite from "expo-sqlite";

const API_URL = "https://6b12fd5dfcefbeb981f3b1b7.mockapi.io/criaturas";

export default function Bestiario() {
    const [bestas, setBestas] = useState([]);
    const [nomeCriatura, setNomeCriatura] = useState("");
    const [habitat, setHabitat] = useState("");
    const [perigo, setPerigo] = useState(0);
    const [poder, setPoder] = useState("");
    const [idEditando, setIdEditando] = useState(0);
    const [erro, setErro] = useState("");

    async function buscarCriaturas() {
        const resposta = await fetch(API_URL);
        const dados = await resposta.json();
        setBestas(dados);
    }

    async function salvarCriatura() {
        const numeroPerigo = Number(perigo);

        if (
            nomeCriatura.trim() === "" ||
            habitat.trim() === "" ||
            perigo.trim() === ""
        ) {
            setErro("Preencha nome, habitat e perigo.");
            return;
        }

        if (
            perigo !== "1" &&
            perigo !== "2" &&
            perigo !== "3" &&
            perigo !== "4" &&
            perigo !== "5"
        ) {
            setErro("O nível de perigo deve ser um número de 1 a 5.");
            return;
        }


        if (idEditando === 0) {
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome: nomeCriatura,
                    habitat: habitat,
                    perigo: numeroPerigo,
                    poder: poder,
                }),
            });
        } else {
            await fetch(API_URL + "/" + idEditando, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome: nomeCriatura,
                    habitat: habitat,
                    perigo: numeroPerigo,
                    poder: poder,
                }),
            });

            setIdEditando(0);
        }
        setNomeCriatura("");
        setHabitat("");
        setPerigo("");
        setPoder("");

        buscarCriaturas();
    }

    async function excluir(id) {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
        });
        buscarCriaturas();
    }

    function textoPerigo(nivel) {
        const n = Number(nivel);

        if (n == 5) {
            return "Fuja";
        } else if (n >= 3) {
            return "Atenção";
        } else if (n >= 1) {
            return "Inofensivo";
        } else if (n > 5 || n < 1) {
            return "Esse nível não é válido";
        } else {
            return "";
        }
    }

    async function editar(item) {
        setErro("");
        setIdEditando(item.id);
        setNomeCriatura(item.nome);
        setHabitat(item.habitat);
        setPerigo(String(item.perigo));
        setPoder(item.poder);
    }

    useEffect(() => {
        buscarCriaturas();
    }, []);

    return (
        <SafeAreaView style={styles.tela} edges={["bottom"]}>
            <Stack.Screen options={{ title: "🕯️ Bestiário " }} />

            <TextInput
                style={styles.campo}
                value={nomeCriatura}
                onChangeText={setNomeCriatura}
                placeholder="Nome da Criatura"
                placeholderTextColor="#7A8A9E"
            />

            <TextInput
                style={styles.campo}
                value={habitat}
                onChangeText={setHabitat}
                placeholder="Habitat em que vive"
                placeholderTextColor="#7A8A9E"
            />

            <TextInput
                style={styles.campo}
                value={perigo}
                onChangeText={setPerigo}
                keyboardType="numeric"
                placeholder="Nível de Perigo (1 a 5)"
                placeholderTextColor="#7A8A9E"
            />
            {textoPerigo(perigo) !== "" ? (
                <Text style={styles.classificacao}>Erro: {textoPerigo(perigo)}</Text>
            ) : null}

            <TextInput
                style={styles.campo}
                value={poder}
                onChangeText={setPoder}
                placeholder="Descrição de poder"
                placeholderTextColor="#7A8A9E"
            />

            {erro !== "" ? <Text style={styles.erro}>{erro}</Text> : null}

            <Button title="Salvar criatura" color="#6E1D2A" onPress={salvarCriatura} />


            <FlatList
                style={styles.lista}
                data={bestas}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <View style={styles.cartaoItem}>
                        <View style={styles.item}>
                            <Text style={styles.linhaTitulo}>
                                <Text style={styles.rotulo}>Nome da Criatura: </Text>
                                {item.nome}
                            </Text>

                            <Text style={styles.linhaInfo}>
                                <Text style={styles.rotulo}>Habitat: </Text>
                                {item.habitat}
                            </Text>

                            <Text style={styles.linhaInfo}>
                                <Text style={styles.rotulo}>Perigo: </Text>
                                {item.perigo} — {textoPerigo(item.perigo)}
                            </Text>

                            {item.poder ? (
                                <Text style={styles.linhaInfo}>
                                    <Text style={styles.rotulo}>Poder: </Text>
                                    {item.poder}
                                </Text>
                            ) : null}
                        </View>

                        <View style={styles.botoes}>
                            <View style={styles.espacoBotao}>
                                <Button
                                    title="Editar"
                                    color="#3B536E"
                                    onPress={() => editar(item)}
                                />
                            </View>
                            <View style={styles.espacoBotao}>
                                <Button
                                    title="Excluir"
                                    color="#991B1B"
                                    onPress={() => excluir(item.id)}
                                />
                            </View>
                        </View>
                    </View>
                )}
            />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: {
    flex: 1,
    backgroundColor: "#0E131A",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  campo: {
    backgroundColor: "#161E29",
    borderWidth: 1,
    borderColor: "#2C3A4E",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: "#F2E8D5",
    marginBottom: 10,
  },
  classificacao: {
    color: "#D4AF37",
    fontWeight: "600",
    marginBottom: 10,
  },
  erro: {
    color: "#F87171",
    fontWeight: "600",
    marginBottom: 10,
  },
  lista: {
    flex: 1,
    marginTop: 16,
  },
  cartaoItem: {
    marginBottom: 14,
  },
  item: {
    backgroundColor: "#161E29",
    borderWidth: 1,
    borderColor: "#2C3A4E",
    borderLeftWidth: 4,
    borderLeftColor: "#D4AF37",
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    gap: 6,
  },
  linhaTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#F2E8D5",
    marginBottom: 2,
  },
  linhaInfo: {
    fontSize: 14,
    color: "#CBD5E1",
  },
  rotulo: {
    color: "#D4AF37",
    fontWeight: "bold",
  },
  botoes: {
    flexDirection: "row",
    gap: 8,
  },
  espacoBotao: {
    flex: 1,
  },
});


