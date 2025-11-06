import { LinearGradient } from "expo-linear-gradient";
import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ContactScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!name || !email || !message) {
      Alert.alert("⚠️ Champs vides", "Veuillez remplir tous les champs.");
      return;
    }
    Alert.alert("✅ Message envoyé", "Merci pour votre message !");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <LinearGradient
      colors={["#0f172a", "#1e1b4b", "#0f172a"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.root}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Stack.Screen
          options={{
            title: "Contact",
            headerShown: true,
            headerTintColor: "#f8fafc",
            headerStyle: { backgroundColor: "#0f172a" },
          }}
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Contactez-moi</Text>
            <Text style={styles.subtitle}>
              Laissez un message et je vous répondrai rapidement 💬
            </Text>

            <View style={styles.form}>
              <TextInput
                placeholder="Votre nom"
                placeholderTextColor="#94a3b8"
                value={name}
                onChangeText={setName}
                style={styles.input}
              />
              <TextInput
                placeholder="Email"
                placeholderTextColor="#94a3b8"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
              />
              <TextInput
                placeholder="Message"
                placeholderTextColor="#94a3b8"
                value={message}
                onChangeText={setMessage}
                style={[styles.input, styles.textarea]}
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.actions}>
              <TouchableOpacity onPress={handleSend} style={styles.primaryButton}>
                <LinearGradient
                  colors={["#3b82f6", "#06b6d4"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryGradient}
                >
                  <Text style={styles.primaryText}>Envoyer</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.back()}
                style={styles.secondaryButton}
              >
                <Text style={styles.secondaryText}>Retour</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    padding: 24,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#f8fafc",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#cbd5e1",
    marginBottom: 20,
    textAlign: "center",
  },
  form: {
    width: "100%",
    gap: 14,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    shadowColor: "#6366f1",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    color: "#f1f5f9",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  textarea: {
    height: 120,
    textAlignVertical: "top",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 14,
    marginTop: 28,
  },
  primaryButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  primaryGradient: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  primaryText: {
    color: "#f8fafc",
    fontWeight: "800",
    fontSize: 16,
    textAlign: "center",
  },
  secondaryButton: {
    borderColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  secondaryText: {
    color: "#e2e8f0",
    fontWeight: "700",
    fontSize: 16,
  },
});
