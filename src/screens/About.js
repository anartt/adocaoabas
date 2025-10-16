import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function About() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <MaterialIcons name="pets" size={60} color="#FF85A2" />
        <Text style={styles.title}>Sobre o Abrigo de Pets</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.text}>
          🐾 Bem-vindo ao nosso abrigo fictício! Somos apaixonados por conectar pets adoráveis 
          com lares cheios de amor. Nossa missão é garantir que cada animalzinho encontre 
          uma família que mereça sua lealdade e carinho.
        </Text>
      </View>

      <View style={styles.featuresContainer}>
        <View style={styles.featureItem}>
          <MaterialIcons name="favorite" size={28} color="#FF85A2" />
          <Text style={styles.featureText}>Amor Incondicional</Text>
        </View>
        
        <View style={styles.featureItem}>
          <MaterialIcons name="health-and-safety" size={28} color="#FF85A2" />
          <Text style={styles.featureText}>Cuidados Veterinários</Text>
        </View>
        
        <View style={styles.featureItem}>
          <MaterialIcons name="home" size={28} color="#FF85A2" />
          <Text style={styles.featureText}>Lar Temporário</Text>
        </View>
      </View>

      <View style={styles.contactCard}>
        <Text style={styles.contactTitle}>Entre em Contato</Text>
        <Text style={styles.contactText}>📧 email@abrigopets.com</Text>
        <Text style={styles.contactText}>📞 (11) 99999-9999</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFF9FB" 
  },
  contentContainer: {
    padding: 24,
    paddingTop: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  title: { 
    fontSize: 28, 
    fontWeight: "bold", 
    color: "#FF6B8B", 
    marginTop: 16,
    textAlign: "center"
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#FF85A2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderLeftWidth: 4,
    borderLeftColor: "#FF85A2",
  },
  text: { 
    fontSize: 16, 
    color: "#666", 
    textAlign: "center", 
    lineHeight: 24,
  },
  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  featureItem: {
    alignItems: "center",
    backgroundColor: "#FFF0F5",
    padding: 16,
    borderRadius: 16,
    flex: 1,
    marginHorizontal: 6,
  },
  featureText: {
    fontSize: 12,
    color: "#FF6B8B",
    marginTop: 8,
    textAlign: "center",
    fontWeight: "600",
  },
  contactCard: {
    backgroundColor: "#FFE8F0",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6B8B",
    marginBottom: 12,
  },
  contactText: {
    fontSize: 14,
    color: "#888",
    marginBottom: 6,
  },
});