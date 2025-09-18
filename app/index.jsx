import React, { useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  Platform,
  Animated,
  Image,
} from "react-native";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const isWeb = Platform.OS === "web";

  // Animation for buttons
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const animateButton = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.97,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      {isWeb ? (
        <ImageBackground
          source={{ uri: "https://m.media-amazon.com/images/I/A1btp-E1m6L.jpg" }}
          style={styles.background}
        />
      ) : (
        <ImageBackground
          source={{
            uri: "https://media.licdn.com/dms/image/v2/D4D12AQHldWqw1tUCSg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1701301154192?e=2147483647&v=beta&t=mMF9i09FICzeK_c13q47J31Vq5PYpFzUFvj69cHWK1Y",
          }}
          style={styles.background}
        />
      )}

      <View style={styles.overlay}>
        {/* Logo Image */}
        <Image
          source={{
            uri: "https://thumb.ac-illust.com/eb/eb8d31015f7dbe4a854dd3d22cee1ea0_t.jpeg",
          }}
          style={styles.logoImage}
        />

        {/* Title */}
        <Text style={styles.logo}>MangaVoyage</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Discover, collect, and explore your favorite manga
        </Text>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <Link href="./signup" asChild>
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={animateButton}
                style={[styles.button, styles.signupButton]}
              >
                <Text style={styles.buttonText}>Sign Up</Text>
              </TouchableOpacity>
            </Animated.View>
          </Link>

          <Link href="./login" asChild>
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={animateButton}
                style={[styles.button, styles.loginButton]}
              >
                <Text style={styles.buttonText}>Login</Text>
              </TouchableOpacity>
            </Animated.View>
          </Link>
        </View>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.55)", // dark overlay for readability
    paddingHorizontal: 20,
  },
  logoImage: {
    width: 90,
    height: 90,
    marginBottom: 15,
    borderRadius: 45, // circle logo
    backgroundColor: "#fff", // white background behind transparent logos
  },
  logo: {
    fontSize: 34,
    fontWeight: "900", // extra bold
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#f5f5f5",
    marginBottom: 40,
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 280,
    textShadowColor: "rgba(0,0,0,0.6)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  buttonContainer: {
    alignItems: "center",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 18,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 140, // short buttons, not full width
  },
  signupButton: {
    backgroundColor: "#ff6b6b",
  },
  loginButton: {
    backgroundColor: "#4ecdc4",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700", // bold text
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
