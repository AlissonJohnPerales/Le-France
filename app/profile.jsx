// app/profile.jsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { auth } from "../firebaseConfig";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";

const db = getFirestore();

export default function ProfileScreen() {
  const user = auth.currentUser;
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [reservations, setReservations] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Reservation form
  const [resForm, setResForm] = useState({ date: "", time: "", guests: "" });
  const [editingResId, setEditingResId] = useState(null);

  // Favorites form
  const [favForm, setFavForm] = useState({ name: "", image: "" });
  const [editingFavId, setEditingFavId] = useState(null);

  // Load profile
  useEffect(() => {
    if (user) {
      const docRef = doc(db, "users", user.uid);
      getDoc(docRef).then((snap) => {
        if (snap.exists()) setProfile(snap.data());
      });
    }
  }, [user]);

  // Realtime reservations
  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(
      collection(db, "users", user.uid, "reservations"),
      (snapshot) => {
        setReservations(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      }
    );
    return unsub;
  }, [user]);

  // Realtime favorites
  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(
      collection(db, "users", user.uid, "favorites"),
      (snapshot) => {
        setFavorites(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      }
    );
    return unsub;
  }, [user]);

  // Save Profile
  const saveProfile = async () => {
    if (user) {
      await setDoc(doc(db, "users", user.uid), profile, { merge: true });
      alert("Profile updated!");
    }
  };

  // Save Reservation
  const saveReservation = async () => {
    if (!resForm.date || !resForm.time || !resForm.guests) return;

    if (editingResId) {
      await updateDoc(doc(db, "users", user.uid, "reservations", editingResId), {
        ...resForm,
        guests: parseInt(resForm.guests),
      });
      setEditingResId(null);
    } else {
      await addDoc(collection(db, "users", user.uid, "reservations"), {
        ...resForm,
        guests: parseInt(resForm.guests),
        status: "Pending",
      });
    }
    setResForm({ date: "", time: "", guests: "" });
  };

  const deleteReservation = async (id) => {
    await deleteDoc(doc(db, "users", user.uid, "reservations", id));
  };

  const confirmReservation = async (id) => {
    await updateDoc(doc(db, "users", user.uid, "reservations", id), {
      status: "Confirmed",
    });
  };

  const startEditingReservation = (res) => {
    setEditingResId(res.id);
    setResForm({
      date: res.date,
      time: res.time,
      guests: res.guests.toString(),
    });
  };

  // Save Favorite
  const saveFavorite = async () => {
    if (!favForm.name || !favForm.image) return;

    if (editingFavId) {
      await updateDoc(doc(db, "users", user.uid, "favorites", editingFavId), favForm);
      setEditingFavId(null);
    } else {
      await addDoc(collection(db, "users", user.uid, "favorites"), favForm);
    }
    setFavForm({ name: "", image: "" });
  };

  const deleteFavorite = async (id) => {
    await deleteDoc(doc(db, "users", user.uid, "favorites", id));
  };

  const startEditingFavorite = (fav) => {
    setEditingFavId(fav.id);
    setFavForm({ name: fav.name, image: fav.image });
  };

  // 🔹 Logout Function
  const handleLogout = async () => {
    try {
      await auth.signOut();
      alert("You have been logged out!");
    } catch (error) {
      alert("Logout failed: " + error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: "https://imgs.search.brave.com/9j_BKNtZkXd55LIqhuOIWPOJnzCrcIJF6XG3N1_aqa4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2ExL2Q4/LzYyL2ExZDg2Mjcx/MWJhNTFmMmExOWM2/YzBjNGE4OTFlYjQy/LmpwZw" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>
          {profile.firstName} {profile.lastName}
        </Text>
        <Text>Member since 2020</Text>

        {/* 🔹 Logout Button */}
        <Button title="Logout" color="red" onPress={handleLogout} />
      </View>

      {/* Profile Form */}
      <Text style={styles.sectionTitle}>Personal Information</Text>
      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={profile.firstName}
        onChangeText={(t) => setProfile({ ...profile, firstName: t })}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={profile.lastName}
        onChangeText={(t) => setProfile({ ...profile, lastName: t })}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={profile.email}
        onChangeText={(t) => setProfile({ ...profile, email: t })}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={profile.phone}
        onChangeText={(t) => setProfile({ ...profile, phone: t })}
      />
      <Button title="Save Profile" onPress={saveProfile} />

      {/* Reservations */}
      <Text style={styles.sectionTitle}>Upcoming Reservations</Text>
      <TextInput
        style={styles.input}
        placeholder="Date (YYYY-MM-DD)"
        value={resForm.date}
        onChangeText={(t) => setResForm({ ...resForm, date: t })}
      />
      <TextInput
        style={styles.input}
        placeholder="Time (e.g. 7:30 PM)"
        value={resForm.time}
        onChangeText={(t) => setResForm({ ...resForm, time: t })}
      />
      <TextInput
        style={styles.input}
        placeholder="Guests"
        keyboardType="numeric"
        value={resForm.guests}
        onChangeText={(t) => setResForm({ ...resForm, guests: t })}
      />
      <Button
        title={editingResId ? "Update Reservation" : "Add Reservation"}
        onPress={saveReservation}
      />

      <FlatList
        data={reservations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>
              {item.date} - {item.time}
            </Text>
            <Text>
              {item.guests} Guests - {item.status}
            </Text>
            <View style={{ flexDirection: "row", marginTop: 5, gap: 5 }}>
              <Button title="Edit" onPress={() => startEditingReservation(item)} />
              <Button
                title="Confirm"
                color="green"
                onPress={() => confirmReservation(item.id)}
              />
              <Button
                title="Delete"
                color="red"
                onPress={() => deleteReservation(item.id)}
              />
            </View>
          </View>
        )}
      />

      {/* Favorites */}
      <Text style={styles.sectionTitle}>Favorite Dishes</Text>
      <TextInput
        style={styles.input}
        placeholder="Dish Name"
        value={favForm.name}
        onChangeText={(t) => setFavForm({ ...favForm, name: t })}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL"
        value={favForm.image}
        onChangeText={(t) => setFavForm({ ...favForm, image: t })}
      />
      <Button
        title={editingFavId ? "Update Favorite" : "Add Favorite"}
        onPress={saveFavorite}
      />

      <FlatList
        horizontal
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={{ width: 80, height: 80, borderRadius: 8 }}
            />
            <Text>{item.name}</Text>
            <View style={{ flexDirection: "row", gap: 5 }}>
              <Button title="Edit" onPress={() => startEditingFavorite(item)} />
              <Button
                title="Remove"
                color="red"
                onPress={() => deleteFavorite(item.id)}
              />
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", padding: 16 },
  header: { alignItems: "center", marginBottom: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 22, fontWeight: "bold" },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "white",
    padding: 10,
    marginVertical: 6,
    borderRadius: 8,
    elevation: 2,
  },
});
