import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { colors } from "../styles/colors";
import { BottomTabNavigation } from "./BottomTabNavigation";
import { CustomDrawerContent } from "../components/CustomDrawerContent";


import { GaleriaScreen } from "../screens/Galeria";
import { CameraScreen } from "../screens/Camera";
import { MapScreen } from "../screens/Map";

const Drawer = createDrawerNavigator();

export function MainDrawerNavigation() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        drawerStyle: { backgroundColor: colors.primary },
      }}
    >

      {/* Mantém a navegação Tab */}
      <Drawer.Screen 
        name="Menu" 
        component={BottomTabNavigation} 
        options={{ headerShown: false }} 
      />

      {/* Add itens individuais ao Drawer */}
      <Drawer.Screen 
        name="Galeria" 
        component={GaleriaScreen} 
        options={{ title: "Minha Galeria" }} 
      />

      <Drawer.Screen 
        name="Câmera" 
        component={CameraScreen} 
        options={{ title: "Câmera" }} 
      />

      <Drawer.Screen 
        name="Mapa" 
        component={MapScreen} 
        options={{ title: "Mapa" }} 
      />

    </Drawer.Navigator>
  );
}
