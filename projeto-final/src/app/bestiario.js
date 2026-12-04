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

export default function Hamburgueria() {
    const [bestas, setBestas] = useState([]);
    const [nomeCriatura, setNomeCriatura] = useState("");
    const [habitat, setHabitat] = useState("");
    const [perigo, setPerigo] = useState(0);
    const [poder, setPoder] = useState("");
    const [idEditando, setIdEditando] = useState(0);

    async function buscarCriaturas() {
        const resposta = await fetch(API_URL);
        const dados = await resposta.json();
        setBestas(dados);
    }

    async function salvarCriatura() {
    if (idEditando === 0) {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeCriatura,
          habitat: habitat,
          perigo: perigo,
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
          perigo: perigo,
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

}