// app/LandingPage.jsx
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";

const menuData = {
  starters: [
    {
      id: "1",
      name: "Escargots de Bourgogne",
      desc: "Snails baked in garlic-parsley butter, served with crusty bread",
      price: "€14.50",
      image: "http://static.photos/food/640x360/101",
    },
    {
      id: "2",
      name: "Foie Gras Mi-Cuit",
      desc: "Duck liver pâté with fig compote and toasted brioche",
      price: "€18.00",
      image: "http://static.photos/food/640x360/102",
    },
    {
      id: "3",
      name: "Soupe à l'Oignon",
      desc: "Classic French onion soup with gruyère crouton",
      price: "€12.00",
      image: "http://static.photos/food/640x360/103",
    },
  ],
  mains: [
    {
      id: "4",
      name: "Bœuf Bourguignon",
      desc: "Slow-cooked beef in red wine with mushrooms and pearl onions",
      price: "€24.50",
      image: "http://static.photos/food/640x360/104",
    },
    {
      id: "5",
      name: "Confit de Canard",
      desc: "Duck leg confit with potato gratin and green beans",
      price: "€26.00",
      image: "http://static.photos/food/640x360/105",
    },
    {
      id: "6",
      name: "Bouillabaisse",
      desc: "Provençal fish stew with rouille and crusty bread",
      price: "€28.50",
      image: "http://static.photos/food/640x360/106",
    },
  ],
  desserts: [
    {
      id: "7",
      name: "Crème Brûlée",
      desc: "Vanilla custard with caramelized sugar crust",
      price: "€9.50",
      image: "http://static.photos/food/640x360/107",
    },
    {
      id: "8",
      name: "Tarte Tatin",
      desc: "Upside-down caramelized apple tart with crème fraîche",
      price: "€10.50",
      image: "http://static.photos/food/640x360/108",
    },
    {
      id: "9",
      name: "Assortiment de Macarons",
      desc: "Selection of six French macarons in seasonal flavors",
      price: "€12.00",
      image: "http://static.photos/food/640x360/109",
    },
  ],
};

const MenuSection = ({ title, items }) => (
  <View style={{ marginBottom: 24 }}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <FlatList
      horizontal
      data={items}
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.cardImage} />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
            <View style={styles.cardFooter}>
              <Text style={styles.cardPrice}>{item.price}</Text>
              <TouchableOpacity style={styles.addBtn}>
                <Text style={styles.addBtnText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    />
  </View>
);

export default function LandingPage() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* Profile Button */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.push("/profile")}>
          <Text style={styles.profileBtn}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <ImageBackground
        source={{ uri: "http://static.photos/food/1200x630/42" }}
        style={styles.hero}
      >
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Our Menu</Text>
          <Text style={styles.heroSubtitle}>
            Authentic French cuisine crafted with passion and tradition
          </Text>
        </View>
      </ImageBackground>

      {/* Menu Sections */}
      <View style={{ padding: 16 }}>
        <MenuSection title="Les Entrées" items={menuData.starters} />
        <MenuSection title="Les Plats Principaux" items={menuData.mains} />
        <MenuSection title="Les Desserts" items={menuData.desserts} />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>La Belle Cuisine</Text>
        <Text style={styles.footerText}>
          123 Rue de Paris{"\n"}75001 Paris, France{"\n"}+33 1 23 45 67 89
        </Text>
        <Text style={[styles.footerText, { marginTop: 8 }]}>
          © 2025 La Belle Cuisine. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f5f0" },

  topBar: {
    padding: 12,
    alignItems: "flex-end",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  profileBtn: { fontSize: 16, fontWeight: "600", color: "#c53030" },

  hero: { height: 250, justifyContent: "center" },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.4)" },
  heroContent: { alignItems: "center", paddingHorizontal: 16 },
  heroTitle: { fontSize: 32, fontWeight: "bold", color: "#fff", marginBottom: 8 },
  heroSubtitle: { fontSize: 16, color: "#fff", textAlign: "center" },

  sectionTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 12, textAlign: "center" },

  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginRight: 12,
    width: 260,
    overflow: "hidden",
    elevation: 3,
  },
  cardImage: { width: "100%", height: 140 },
  cardContent: { padding: 12 },
  cardTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  cardDesc: { fontSize: 14, color: "#555", marginBottom: 8 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardPrice: { fontSize: 16, fontWeight: "bold", color: "#c53030" },
  addBtn: {
    backgroundColor: "#c53030",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  addBtnText: { color: "#fff", fontWeight: "bold" },

  footer: { backgroundColor: "#111", padding: 20, alignItems: "center", marginTop: 20 },
  footerTitle: { fontSize: 18, fontWeight: "bold", color: "#fff", marginBottom: 6 },
  footerText: { fontSize: 14, color: "#aaa", textAlign: "center" },
});
