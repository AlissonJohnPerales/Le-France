// app/reservations.jsx
import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, TextInput, StyleSheet } from "react-native";
import { db } from "../../firebaseConfig"; 
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot 
} from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

export default function ReservationsScreen() {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ text: "" });

  // 🔥 Listen to Firestore changes
  useEffect(() => {
    if (!user) return;
    const ref = collection(db, "users", user.uid, "reservations");

    const unsubscribe = onSnapshot(ref, (snapshot) => {
      setReservations(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => unsubscribe();
  }, [user]);

  // Add or Update
  const saveReservation = async () => {
    if (!form.text) return;

    if (editingId) {
      const ref = doc(db, "users", user.uid, "reservations", editingId);
      await updateDoc(ref, { text: form.text });
      setEditingId(null);
    } else {
      await addDoc(collection(db, "users", user.uid, "reservations"), {
        text: form.text,
      });
    }
    setForm({ text: "" });
  };

  // Delete
  const deleteReservation = async (id) => {
    await deleteDoc(doc(db, "users", user.uid, "reservations", id));
  };

  // Edit
  const startEditing = (item) => {
    setEditingId(item.id);
    setForm({ text: item.text });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reservations (Basic CRUD)</Text>

      <TextInput
        style={styles.input}
        placeholder="Reservation info..."
        value={form.text}
        onChangeText={(t) => setForm({ text: t })}
      />
      <Button
        title={editingId ? "Update" : "Add"}
        onPress={saveReservation}
      />

      <FlatList
        data={reservations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>{item.text}</Text>
            <Button title="Confirm Reservation" onPress={() => startEditing(item)} />
            <Button title="Delete" color="red" onPress={() => deleteReservation(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 8, marginBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", marginVertical: 5 },
});
