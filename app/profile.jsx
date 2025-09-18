import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  FlatList,
  ImageBackground,
  ScrollView,
  Modal,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { auth, db } from "../firebaseConfig";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { signOut, updateProfile } from "firebase/auth";
import { router } from "expo-router";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function Profile() {
  const user = auth.currentUser;
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState(null);
  const [newItem, setNewItem] = useState("");
  const [bucketList, setBucketList] = useState([]);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editText, setEditText] = useState("");
  const [editId, setEditId] = useState(null);
  const storage = getStorage();

  // Load profile data
  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setName(data.name || "");
        setPhoto(data.photo || null);
      } else {
        setName(user.displayName || "");
        setPhoto(user.photoURL || null);
      }
    };
    loadProfile();
  }, [user]);

  // Listen for bucket list updates
  useEffect(() => {
    if (!user) return;
    const listRef = collection(db, "users", user.uid, "bucketList");
    const unsubscribe = onSnapshot(listRef, (snapshot) => {
      setBucketList(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, [user]);

  // Pick photo
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  // Save profile
  const saveProfile = async () => {
    try {
      let photoURL = photo;

      if (photo && photo.startsWith("file:")) {
        const response = await fetch(photo);
        const blob = await response.blob();
        const storageRef = ref(storage, `profilePics/${user.uid}.jpg`);
        await uploadBytes(storageRef, blob);
        photoURL = await getDownloadURL(storageRef);
      }

      await setDoc(
        doc(db, "users", user.uid),
        { name, photo: photoURL },
        { merge: true }
      );

      await updateProfile(user, {
        displayName: name,
        photoURL,
      });

      Alert.alert("Profile updated!");
    } catch (error) {
      console.error(error);
      Alert.alert("Error updating profile");
    }
  };

  // Add bucket list item
  const addItem = async () => {
  if (!newItem.trim()) return;
  await addDoc(collection(db, "users", user.uid, "bucketList"), {
    text: newItem,
  });
  setNewItem("");
  Alert.alert("✅ Success", "Item added!");
};


  // Delete item
  const deleteItem = async (id) => {
  await deleteDoc(doc(db, "users", user.uid, "bucketList", id));
  Alert.alert("🗑️ Deleted", "Item removed!");
};


  // Open modal for edit
  const openEditModal = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
    setEditModalVisible(true);
  };

  // Save edit
  const saveEdit = async () => {
  if (editId && editText.trim()) {
    await updateDoc(doc(db, "users", user.uid, "bucketList", editId), {
      text: editText,
    });
    Alert.alert("✅ Success", "Item updated!");
  }
  setEditModalVisible(false);
  setEditId(null);
  setEditText("");
};

  // Logout
  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/");
  };

  return (
    <ImageBackground
      source={{
        uri: "https://giffiles.alphacoders.com/221/221581.gif",
      }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.scroll}>
          {/* Profile Info Section */}
          <Text style={styles.sectionTitle}>👤 Profile Info</Text>

          <TouchableOpacity onPress={pickImage}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.placeholder]}>
                <Text style={{ color: "#aaa" }}>Pick Photo</Text>
              </View>
            )}
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
            <Text style={styles.saveText}>Save Profile</Text>
          </TouchableOpacity>

          {/* Bucket List Section */}
          <Text style={styles.sectionTitle}>📋 My Bucket List</Text>

          <TextInput
            style={styles.input}
            placeholder="Add to bucket list..."
            placeholderTextColor="#999"
            value={newItem}
            onChangeText={setNewItem}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addItem}>
            <Text style={styles.saveText}>Add Item</Text>
          </TouchableOpacity>

          {bucketList.map((item) => (
            <View key={item.id} style={styles.listItem}>
              <Text style={{ color: "#fff" }}>{item.text}</Text>
              <View style={{ flexDirection: "row" }}>
                <TouchableOpacity onPress={() => openEditModal(item.id, item.text)}>
                  <Text style={styles.edit}>✏️</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteItem(item.id)}>
                  <Text style={styles.delete}>❌</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          {/* Logout button at bottom */}
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Edit Modal */}
        <Modal visible={editModalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Edit Item</Text>
              <TextInput
                style={styles.input}
                value={editText}
                onChangeText={setEditText}
              />
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditModalVisible(false)}>
                  <Text style={styles.saveText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveBtn} onPress={saveEdit}>
                  <Text style={styles.saveText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  scroll: {
    alignItems: "center",
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 15,
    marginTop: 25,
    textAlign: "center",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  placeholder: {
    backgroundColor: "#333",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    width: 280,
    backgroundColor: "rgba(34,34,34,0.8)",
    color: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  saveBtn: {
    backgroundColor: "#4ecdc4",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 15,
    width: 120,
  },
  addBtn: {
    backgroundColor: "#1e90ff",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 20,
    width: 120,
  },
  saveText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
    textAlign: "center",
  },
  logoutBtn: {
    backgroundColor: "#ff6b6b",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 30,
    width: 200,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "rgba(51,51,51,0.85)",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 10,
    width: 280,
  },
  edit: {
    marginRight: 12,
    color: "yellow",
    fontSize: 18,
  },
  delete: {
    color: "red",
    fontSize: 18,
  },
  // ✅ Modal styles
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalContent: {
    width: 300,
    backgroundColor: "#222",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 15,
  },
  modalActions: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
    width: "100%",
  },
  cancelBtn: {
    backgroundColor: "#888",
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: "center",
    width: "45%",
  },
});
