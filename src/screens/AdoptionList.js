import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const pets = [
  { 
    id: "1", 
    name: "Rex", 
    type: "Cachorro", 
    breed: "Golden Retriever",
    age: "2 anos",
    gender: "Macho",
    image: "https://i.pinimg.com/736x/99/41/84/994184abdd66ed1011833185c5d923b9.jpg" // Emoji
  },
  { 
    id: "2", 
    name: "Mimi", 
    type: "Gato", 
    breed: "Siamês",
    age: "1 ano",
    gender: "Fêmea",
    image: "https://i.pinimg.com/1200x/fa/08/2e/fa082eb0ccf7cf69d50fb9256dceef45.jpg" // Emoji
  },
  { 
    id: "3", 
    name: "Bolt", 
    type: "Cachorro", 
    breed: "Vira-lata",
    age: "3 anos",
    gender: "Macho",
    image: "https://i.pinimg.com/736x/88/f9/8a/88f98a39377ccccd40c9e7c16b0a1887.jpg" // URL
  },
  { 
    id: "4", 
    name: "Luna", 
    type: "Gato", 
    breed: "Persa",
    age: "2 meses",
    gender: "Fêmea",
    image: "https://i.pinimg.com/736x/50/3d/ac/503dac073572d9c91d62bc5f93fdc257.jpg" // Emoji
  },
];

export default function AdoptionList({ navigation }) {
  const getPetColor = (type) => {
    return type === "Cachorro" ? "#FFB6C1" : "#B5EAD7";
  };

  // Função para verificar se é URL ou emoji
  const isURL = (str) => {
    return str.startsWith('http');
  };

  const renderPetImage = (item) => {
    if (isURL(item.image)) {
      return (
        <Image 
          source={{ uri: item.image }} 
          style={styles.petImage}
          resizeMode="cover"
        />
      );
    } else {
      return <Text style={styles.petEmoji}>{item.image}</Text>;
    }
  };

  const renderPetCard = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: getPetColor(item.type) }]}
      onPress={() => navigation.navigate("PetDetails", { pet: item })}
    >
      <View style={styles.cardHeader}>
        {renderPetImage(item)}
        <View style={styles.petInfo}>
          <Text style={styles.petName}>{item.name}</Text>
          <Text style={styles.petType}>{item.type} • {item.breed}</Text>
          <Text style={styles.petDetails}>{item.age} • {item.gender}</Text>
        </View>
        <MaterialIcons name="chevron-right" size={24} color="#CCC" />
      </View>
      
      <View style={styles.cardFooter}>
        <View style={[styles.statusBadge, { backgroundColor: getPetColor(item.type) }]}>
          <Text style={styles.statusText}>Disponível</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nossos Pets</Text>
        <Text style={styles.subtitle}>Encontre seu novo melhor amigo</Text>
      </View>

      <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        renderItem={renderPetCard}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFF9FB",
    paddingTop: 40,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  title: { 
    fontSize: 28, 
    fontWeight: "bold", 
    color: "#FF6B8B",
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    marginTop: 4,
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 6,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  petEmoji: {
    fontSize: 40,
    marginRight: 16,
    width: 50, // Largura consistente com a imagem
    textAlign: "center",
  },
  petImage: {
    width: 50,
    height: 50,
    borderRadius: 25, // Torna a imagem redonda
    marginRight: 16,
  },
  petInfo: {
    flex: 1,
  },
  petName: { 
    fontSize: 20, 
    fontWeight: "bold", 
    color: "#333",
    marginBottom: 4,
  },
  petType: { 
    fontSize: 14, 
    color: "#666",
    marginBottom: 2,
  },
  petDetails: {
    fontSize: 12,
    color: "#999",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "bold",
  },
});