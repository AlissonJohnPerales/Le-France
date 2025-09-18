import React, { useState, useRef } from "react";
import { auth } from "../firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { router } from "expo-router";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  TouchableWithoutFeedback,
  ActivityIndicator,
  ImageBackground,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const passwordRef = useRef(null);
  const confirmRef = useRef(null);

  const validate = () => {
    const tempErrors = {};
    if (!email.trim()) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) tempErrors.email = "Email is invalid";

    if (!password) tempErrors.password = "Password is required";
    else if (password.length < 6)
      tempErrors.password = "Password must be at least 6 characters";

    if (password !== confirmPassword)
      tempErrors.confirmPassword = "Passwords do not match";

    return tempErrors;
  };
 
 const handleSignUp = async () => {
  const tempErrors = validate();
  setErrors(tempErrors);

  if (Object.keys(tempErrors).length === 0) {
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);

      // ✅ Navigate to profile after successful signup
      router.replace("/profile");

      setEmail("");
      setPassword("");
      setConfirmPassword("");
      Keyboard.dismiss();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }
};


  const renderInput = (
    iconName,
    placeholder,
    value,
    setValue,
    error,
    ref,
    secure = false,
    nextRef = null,
    onSubmit = null
  ) => (
    <View style={styles.inputGroup}>
      <View style={[styles.inputContainer, error && styles.inputError]}>
        <Feather name={iconName} size={20} color="#888" style={styles.inputIcon} />
        <TextInput
          ref={ref}
          placeholder={placeholder}
          placeholderTextColor="#999"
          value={value}
          onChangeText={(text) => setValue(text)}
          onBlur={() => setErrors(validate())}
          style={styles.input}
          secureTextEntry={secure}
          returnKeyType={nextRef ? "next" : "done"}
          onSubmitEditing={() => nextRef?.current?.focus() || onSubmit?.()}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType={iconName === "mail" ? "email-address" : "default"}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  const formContent = (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Sign Up</Text>

        {renderInput("mail", "Email", email, setEmail, errors.email, null, false, passwordRef)}
        {renderInput("lock", "Password", password, setPassword, errors.password, passwordRef, true, confirmRef)}
        {renderInput("lock", "Confirm Password", confirmPassword, setConfirmPassword, errors.confirmPassword, confirmRef, true, null, handleSignUp)}

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={handleSignUp}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Create Account</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={{
          uri: "https://m.media-amazon.com/images/I/A1btp-E1m6L.jpg",
        }}
        resizeMode="cover"
        style={styles.imageBackground}
        imageStyle={{ opacity: 0.6 }}
      >
        {Platform.OS === "web" ? (
          formContent
        ) : (
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : undefined}
              style={styles.container}
              keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
            >
              {formContent}
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        )}
      </ImageBackground>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "transparent" },
  container: { flex: 1 },
  imageBackground: { flex: 1, justifyContent: "center" },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 12,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    maxWidth: 480,
    alignSelf: "center",
    width: "100%",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
    textAlign: "center",
    marginBottom: 24,
  },
  inputGroup: { marginBottom: 16 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fafafa",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingLeft: 8,
    fontSize: 18,
    color: "#333",
  },
  inputIcon: { marginRight: 8 },
  inputError: { borderColor: "#ef476f" },
  errorText: { color: "#ef476f", marginTop: 6, fontSize: 13 },
  button: {
    backgroundColor: "#222",
    paddingVertical: 16,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
});
