import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AdoptionStack from "./AdoptionStack";
import AdoptionForm from "../screens/AdoptionForm";
import About from "../screens/About";
import Icon from "react-native-vector-icons/Ionicons";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
<Tab.Navigator
  screenOptions={({ route }) => ({
    headerShown: false,
    tabBarShowLabel: true,
    tabBarStyle: {
      backgroundColor: "#fff",
      borderTopWidth: 0,
      elevation: 8,
      height: 60,
      paddingBottom: 6,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: "600",
    },
    tabBarIcon: ({ color, size, focused }) => {
      let iconName;
      if (route.name === "Adoção") iconName = focused ? "paw" : "paw-outline";
      else if (route.name === "Cadastrar") iconName = focused ? "create" : "create-outline";
      else if (route.name === "Sobre") iconName = focused ? "information-circle" : "information-circle-outline";
      return <Icon name={iconName} size={22} color={color} />;
    },
    tabBarActiveTintColor: "#FF6F61", // cor principal (laranja avermelhado)
    tabBarInactiveTintColor: "#999",
  })}
>
      <Tab.Screen name="Adoção" component={AdoptionStack} />
      <Tab.Screen name="Cadastrar" component={AdoptionForm} />
      <Tab.Screen name="Sobre" component={About} />
    </Tab.Navigator>
  );
}