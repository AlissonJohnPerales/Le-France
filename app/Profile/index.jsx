// app/profile/index.jsx
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { auth } from "../../firebaseConfig";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";

const db = getFirestore();

export default function ProfileScreen() {
  const user = auth.currentUser;
  const [profile, setProfile] = useState({ firstName: "", lastName: "", email: "", phone: "" });

  useEffect(() => {
    if (user) {
      const docRef = doc(db, "users", user.uid);
      getDoc(docRef).then((snap) => {
        if (snap.exists()) setProfile(snap.data());
      });
    }
  }, [user]);

  const saveProfile = async () => {
    if (user) {
      await setDoc(doc(db, "users", user.uid), profile, { merge: true });
      alert("Profile updated!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Info</Text>
      <TextInput style={styles.input} placeholder="First Name" value={profile.firstName} onChangeText={(t) => setProfile({ ...profile, firstName: t })} />
      <TextInput style={styles.input} placeholder="Last Name" value={profile.lastName} onChangeText={(t) => setProfile({ ...profile, lastName: t })} />
      <TextInput style={styles.input} placeholder="Email" value={profile.email} onChangeText={(t) => setProfile({ ...profile, email: t })} />
      <TextInput style={styles.input} placeholder="Phone" value={profile.phone} onChangeText={(t) => setProfile({ ...profile, phone: t })} />
      <Button title="Save Profile" onPress={saveProfile} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8, marginBottom: 12 },
});
