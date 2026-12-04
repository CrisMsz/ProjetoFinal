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

        if (nomeCriatura.trim() === "" || habitat.trim() === "" || perigo.trim() === "") {
            setErro("Preencha nome, habitat e perigo.");
            return;
        }

        if (isNaN(numeroPerigo) || numeroPerigo < 1 || numeroPerigo > 5) {
            setErro("O nível de perigo deve ser um número de 1 a 5.");
            return;
        }

        setErro("");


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
            <Stack.Screen options={{ title: "Bestiário" }} />

            <TextInput
                style={styles.campo}
                value={nomeCriatura}
                onChangeText={setNomeCriatura}
                placeholder="Nome da Criatura"
            />

            <TextInput
                style={styles.campo}
                value={habitat}
                onChangeText={setHabitat}
                placeholder="Habitat em que vive"
            />

            <TextInput
                style={styles.campo}
                value={perigo}
                onChangeText={setPerigo}
                keyboardType="numeric"
                placeholder="Nível de Perigo (1 a 5)"
            />
            {textoPerigo(perigo) !== "" ? (
                <Text>Classificação: {textoPerigo(perigo)}</Text>
            ) : null}

            <TextInput
                style={styles.campo}
                value={poder}
                onChangeText={setPoder}
                placeholder="Descrição de poder"
            />

            {erro !== "" ? <Text style={styles.erro}>{erro}</Text> : null}

            <Button title="Salvar criatura" onPress={salvarCriatura} />

            <FlatList
                style={styles.lista}
                data={bestas}
                renderItem={({ item }) => (
                    <View>
                        <Text style={styles.item}>
                            {item.id} - {item.nome} - {item.habitat} - Perigo: {item.perigo} ({textoPerigo(item.perigo)})
                            {item.poder ? ` - ${item.poder}` : ""}
                        </Text>
                        <Button title="Excluir" onPress={() => excluir(item.id)} />
                        <Button title="Editar" onPress={() => editar(item)} />
                    </View>
                )}
            />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 16,
        paddingTop: 16,
    },

    campo: {
        borderWidth: 1,
        borderColor: "#D9DDE3",
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
        color: "#111827",
        marginBottom: 12,
    },

    lista: {
        flex: 1,
        marginTop: 16,
    },

    item: {
        backgroundColor: "#F1F3F6",
        borderRadius: 12,
        padding: 16,
        marginBottom: 8,
        fontSize: 15,
        color: "#111827",
    },
});


