import { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";
import { db } from "./firebaseConfig";
import { ref, push, onValue } from "firebase/database";

export default function App() {
  const [texto, setTexto] = useState("");
  const [items, setItems] = useState([]);

  const agregarNota = () => {
    if (texto.trim() === "") return;

    const notasRef = ref(db, "notas");
    push(notasRef, {
      texto: texto,
    });

    setTexto("");
  };

  useEffect(() => {
    const notasRef = ref(db, "notas");

    const unsubscribe = onValue(notasRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const lista = Object.keys(data).map((key) => ({
          id: key,
          texto: data[key].texto,
        }));
        setItems(lista);
      } else {
        setItems([]);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <TextInput
        placeholder="Escribe una nota..."
        value={texto}
        onChangeText={setTexto}
        style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
      />
      <Button title="Guardar" onPress={agregarNota} />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={{ marginTop: 10 }}>{item.texto}</Text>
        )}
      />
    </View>
  );
}
