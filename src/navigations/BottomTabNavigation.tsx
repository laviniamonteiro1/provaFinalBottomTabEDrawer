// src/navigations/BottomTabNavigation.tsx
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { CameraScreen } from "../screens/Camera";
import { GaleriaScreen } from "../screens/Galeria";
import { colors } from "../styles/colors";
import { MapScreen } from "../screens/Map";

const Tab = createBottomTabNavigator();

export function BottomTabNavigation() {
  return (
    <Tab.Navigator
      initialRouteName="Galeria"
      screenOptions={{
        tabBarShowLabel: true, // para mostrar o rótulo dos botões
        headerStyle: { backgroundColor: colors.primary }, // cor de fundo do header
        headerTintColor: colors.white, //cor  do escrito do header
        tabBarStyle: { backgroundColor: colors.white }, // cor do fundo dos botões no rodapé
        tabBarActiveTintColor: colors.primary, // cor do ícone e do label do ícone quando clicado
        tabBarInactiveTintColor: colors.gray, // cor do ícone e do label do ícone quando não clicado
      }}
    >
      {/* Galeria */}
      <Tab.Screen
        name="Galeria"
        component={GaleriaScreen}
        options={({ navigation }) => ({
          headerTitle: "Minhas Imagens",
          headerTitleAlign: "left", // adicionar isso para mudar a posição do alinhamento do cabeçalho
          headerTitleStyle: { //adicionar isso para mudar o tamanho da fonte do cabeçalho
            fontSize: 22,
            fontWeight: "bold"
          },
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => (navigation as any).openDrawer()}
              style={{ marginLeft: 12 }}
            >
              <Ionicons name="menu" size={28} color={colors.white} />
            </TouchableOpacity>
          ),
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="images"
              size={28}
              color={focused ? colors.primary : "gray"}
            />
          ),
        })}
      />

      {/* Câmera */}
      <Tab.Screen
        name="Câmera"
        component={CameraScreen}
        options={({ navigation }) => ({
          headerTitle: "Câmera",
          headerTitleAlign: "left",
          headerTitleStyle: {
            fontSize: 22,
            fontWeight: "bold",
          },
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => (navigation as any).openDrawer()}
              style={{ marginLeft: 12 }}
            >
              <Ionicons name="menu" size={28} color={colors.white} />
            </TouchableOpacity>
          ),
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="camera" // para muudar o ícone. 
              size={30}
              color={focused ? colors.primary : "gray"}
            />
          ),
        })}
      />
      {/* Mapa */}
      <Tab.Screen
        name="Mapa"
        component={MapScreen}
        options={({ navigation }) => ({
          headerTitle: "Mapa das Fotos",
          headerTitleAlign: "left",
          headerTitleStyle: {
            fontSize: 22,
            fontWeight: "bold",
          },
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => (navigation as any).openDrawer()}
              style={{ marginLeft: 12 }}
            >
              <Ionicons name="menu" size={28} color={colors.white} />
            </TouchableOpacity>
          ),
          tabBarIcon: ({ color }) => (
            <Ionicons name="map" size={28} color={color} />
          ),
        })}
      />
    </Tab.Navigator>
  );
}
