// app/profile/favorites.jsx
import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Image, Button, StyleSheet } from "react-native";
import { auth } from "../../firebaseConfig";
import { getFirestore, collection, addDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";

const db = getFirestore();

export default function FavoritesScreen() {
  const user = auth.currentUser;
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (user) {
      const unsub = onSnapshot(collection(db, "users", user.uid, "favorites"), (snap) => {
        setFavorites(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      });
      return unsub;
    }
  }, [user]);

  const addFavorite = async () => {
    if (user) {
      await addDoc(collection(db, "users", user.uid, "favorites"), {
        name: "Boeuf Bourguignon",
        image: "http://static.photos/food/200x200/101",
      });
    }
  };

  const removeFavorite = async (id) => {
    await deleteDoc(doc(db, "users", user.uid, "favorites", id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favorite Dishes</Text>
      <Button title="Add Favorite" onPress={addFavorite} />
      <FlatList
        data={favorites}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={{ width: 80, height: 80, borderRadius: 8 }} />
            <Text>{item.name}</Text>
            <Button title="Remove" color="red" onPress={() => removeFavorite(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  card: { backgroundColor: "#f9f9f9", padding: 10, marginRight: 10, borderRadius: 8, alignItems: "center" },
});
