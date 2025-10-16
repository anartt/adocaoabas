import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AdoptionList from "../screens/AdoptionList";
import PetDetails from "../screens/PetDetails";

const Stack = createNativeStackNavigator();

export default function AdoptionStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AdoptionList" component={AdoptionList} options={{ title: "Pets para adoção" }} />
      <Stack.Screen name="PetDetails" component={PetDetails} options={{ title: "Detalhes do Pet" }} />
    </Stack.Navigator>
  );
}