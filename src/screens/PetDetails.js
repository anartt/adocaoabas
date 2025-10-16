import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function PetDetails({ route, navigation }) {
  const { pet } = route.params;

  const getPetColor = (type) => {
    return type === "Cachorro" ? "#FFB6C1" : "#B5EAD7";
  };

  // Função para verificar se é URL ou emoji
  const isURL = (str) => {
    return str.startsWith('http');
  };

  // Função para renderizar a imagem ou emoji
  const renderPetImage = () => {
    if (isURL(pet.image)) {
      return (
        <Image 
          source={{ uri: pet.image }} 
          style={styles.petImage}
          resizeMode="cover"
        />
      );
    } else {
      return <Text style={styles.petEmoji}>{pet.image}</Text>;
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#FF6B8B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes do Pet</Text>
      </View>

      <View style={[styles.petHeader, { backgroundColor: getPetColor(pet.type) }]}>
        {renderPetImage()}
        <Text style={styles.petName}>{pet.name}</Text>
        <Text style={styles.petType}>{pet.type}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>📋 Informações Básicas</Text>
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Raça</Text>
            <Text style={styles.infoValue}>{pet.breed}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Idade</Text>
            <Text style={styles.infoValue}>{pet.age}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Sexo</Text>
            <Text style={styles.infoValue}>{pet.gender}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Porte</Text>
            <Text style={styles.infoValue}>Médio</Text>
          </View>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>❤️ Personalidade</Text>
        <View style={styles.tagsContainer}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Brincalhão</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Carinhoso</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Calmo</Text>
          </View>
        </View>
        <Text style={styles.description}>
          {pet.name} é um {pet.type.toLowerCase()} extremamente amoroso e cheio de energia. 
          Adora brincar e se dá bem com crianças e outros animais. Está vacinado, 
          castrado e pronto para encontrar um lar definitivo cheio de amor!
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>🏥 Saúde</Text>
        <View style={styles.healthItem}>
          <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
          <Text style={styles.healthText}>Vacinado</Text>
        </View>
        <View style={styles.healthItem}>
          <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
          <Text style={styles.healthText}>Vermifugado</Text>
        </View>
        <View style={styles.healthItem}>
          <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
          <Text style={styles.healthText}>Castrado</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.adoptButton}>
        <Text style={styles.adoptButtonText}>Quero Adotar {pet.name}!</Text>
        <MaterialIcons name="favorite" size={20} color="#FFF" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFF9FB" 
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    paddingTop: 40,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6B8B",
    marginLeft: 16,
  },
  petHeader: {
    alignItems: "center",
    padding: 40,
    margin: 20,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  petEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  petImage: {
    width: 120,
    height: 120,
    borderRadius: 60, // Torna a imagem redonda
    marginBottom: 16,
    borderWidth: 4,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  petName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 8,
  },
  petType: {
    fontSize: 18,
    color: "#FFF",
    opacity: 0.9,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FF6B8B",
    marginBottom: 16,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  infoItem: {
    width: "48%",
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 12,
    color: "#888",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  tag: {
    backgroundColor: "#FFF0F5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
    color: "#FF6B8B",
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
  },
  healthItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  healthText: {
    fontSize: 14,
    color: "#333",
    marginLeft: 12,
  },
  adoptButton: {
    backgroundColor: "#FF6B8B",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 16,
    marginTop: 16,
    shadowColor: "#FF6B8B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  adoptButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8,
  },
});