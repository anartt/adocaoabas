import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function AdoptionForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = () => {
    if (!name || !email) {
      Alert.alert("Ops!", "Por favor, preencha pelo menos nome e email!");
      return;
    }
    
    Alert.alert(
      "Cadastro enviado! 🎉", 
      `Obrigada, ${name}! Entraremos em contato pelo email ${email} para continuarmos o processo de adoção.`,
      [
        { 
          text: "OK", 
          onPress: () => {
            setName("");
            setEmail("");
            setPhone("");
            setAddress("");
          }
        }
      ]
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <MaterialIcons name="assignment" size={50} color="#FF85A2" />
          <Text style={styles.title}>Formulário de Adoção</Text>
          <Text style={styles.subtitle}>Preencha os dados para adotar um amiguinho</Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.inputContainer}>
            <MaterialIcons name="person" size={20} color="#FF85A2" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              value={name} 
              onChangeText={setName} 
              placeholder="Seu nome completo"
              placeholderTextColor="#BBB"
            />
          </View>

          <View style={styles.inputContainer}>
            <MaterialIcons name="email" size={20} color="#FF85A2" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              value={email} 
              onChangeText={setEmail} 
              placeholder="Seu melhor email"
              placeholderTextColor="#BBB"
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputContainer}>
            <MaterialIcons name="phone" size={20} color="#FF85A2" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              value={phone} 
              onChangeText={setPhone} 
              placeholder="Telefone para contato"
              placeholderTextColor="#BBB"
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputContainer}>
            <MaterialIcons name="home" size={20} color="#FF85A2" style={styles.inputIcon} />
            <TextInput 
              style={[styles.input, styles.textArea]} 
              value={address} 
              onChangeText={setAddress} 
              placeholder="Endereço completo"
              placeholderTextColor="#BBB"
              multiline
              numberOfLines={3}
            />
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Enviar Cadastro</Text>
            <MaterialIcons name="pets" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Dicas Importantes</Text>
          <Text style={styles.tipsText}>
            • A adoção é um compromisso de longo prazo{"\n"}
            • Todos os pets são vacinados e castrados{"\n"}
            • Fazemos visita prévia para conhecer seu lar
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFF9FB" 
  },
  scrollContent: {
    padding: 20,
    paddingTop: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  title: { 
    fontSize: 26, 
    fontWeight: "bold", 
    color: "#FF6B8B", 
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginTop: 6,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#FF85A2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF9FB",
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#FFE8F0",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: "#333",
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  submitButton: {
    backgroundColor: "#FF6B8B",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#FF6B8B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8,
  },
  tipsCard: {
    backgroundColor: "#E8F4FF",
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#85C1FF",
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#5A9BDC",
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
});
