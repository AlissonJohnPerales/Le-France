import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ImageBackground, Platform } from 'react-native';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const isWeb = Platform.OS === 'web';

  return (
    <View style={styles.container}>
      {isWeb ? (
        <ImageBackground
          source={{ uri: 'https://m.media-amazon.com/images/I/A1btp-E1m6L.jpg' }}
          style={styles.background}
        />
      ) : (
        <ImageBackground
          source={{ uri: 'https://media.licdn.com/dms/image/v2/D4D12AQHldWqw1tUCSg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1701301154192?e=2147483647&v=beta&t=mMF9i09FICzeK_c13q47J31Vq5PYpFzUFvj69cHWK1Y' }}
          style={styles.background}
        />
      )}

      <View style={styles.overlay}>
        <Text style={styles.title}>Welcome to MangaVoyage</Text>

        <Link href="./profile" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Dev. Profile</Text>
          </TouchableOpacity>
        </Link>

        <Link href="./signup" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </Link>

        <Link href="./login" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </Link>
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#6200ee',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
