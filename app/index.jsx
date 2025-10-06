import React, { useRef, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  Platform,
  Animated,
} from "react-native";
import { useRouter, Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "./context/AuthContext"; // ✅ import auth context

export default function RestaurantHero() {
  const router = useRouter();
  const { user } = useAuth(); // ✅ check logged-in user

  const scaleReserve = useRef(new Animated.Value(1)).current;
  const scaleMenu = useRef(new Animated.Value(1)).current;

  const animateButton = (anim) => {
    Animated.sequence([
      Animated.timing(anim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(anim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  // Spark animation
  const sparkAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(sparkAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
        Animated.timing(sparkAnim, { toValue: 0, duration: 1000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const backgroundUri = Platform.select({
    web: "https://static.photos/food/1200x630/42",
    default: "https://i.ibb.co/J2qQ8N9/restaurant-mobile.jpg",
  });

  // ✅ Reserve button handler
  const handleReserve = () => {
    animateButton(scaleReserve);
    if (user) {
      router.push("/signup");
    } else {
      router.push("/login");
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={{ uri: backgroundUri }} style={styles.background}>
        <View style={styles.overlay}>
          <Text style={styles.title}>Le France</Text>
          <Text style={styles.subtitle}>Authentic French Cuisine</Text>

          <View style={styles.buttonContainer}>
            {/* Reserve a Table Button */}
            <Animated.View style={{ transform: [{ scale: scaleReserve }] }}>
              <TouchableOpacity
                onPress={handleReserve}
                style={[styles.button, styles.reserveButton]}
              >
                <Text style={styles.buttonText}>Reserve a Table</Text>
                <Animated.View
                  style={[
                    styles.spark,
                    {
                      opacity: sparkAnim,
                      transform: [
                        {
                          translateY: sparkAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [-5, -15],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              </TouchableOpacity>
            </Animated.View>

            {/* Menu Button */}
            <Link href="./login" asChild>
              <Animated.View style={{ transform: [{ scale: scaleMenu }] }}>
                <TouchableOpacity
                  onPress={() => animateButton(scaleMenu)}
                  style={[styles.button, styles.menuButton]}
                >
                  <Text style={styles.buttonText}>View Menu</Text>
                  <Animated.View
                    style={[
                      styles.spark,
                      {
                        opacity: sparkAnim,
                        transform: [
                          {
                            translateY: sparkAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: [-5, -15],
                            }),
                          },
                        ],
                      },
                    ]}
                  />
                </TouchableOpacity>
              </Animated.View>
            </Link>
          </View>
        </View>
      </ImageBackground>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, resizeMode: "cover" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: "900",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
    textShadowColor: "#000",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  subtitle: {
    fontSize: 18,
    color: "#ddd",
    marginBottom: 40,
    textAlign: "center",
  },
  buttonContainer: { alignItems: "center" },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 30,
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 180,
    overflow: "visible",
    borderWidth: 2,
    borderColor: "#fff",
  },
  reserveButton: { backgroundColor: "#d35400" },
  menuButton: { backgroundColor: "#2980b9" },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  spark: {
    position: "absolute",
    width: 6,
    height: 6,
    backgroundColor: "#fff",
    borderRadius: 3,
    top: -10,
    right: 20,
  },
});
