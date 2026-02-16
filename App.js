import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importación de pantallas
import HomeScreen from "./screens/HomeScreen";
import ScannerScreen from "./screens/ScannerScreen";
import InfoScreen from "./screens/InfoScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* StatusBar en light para que resalte sobre el fondo oscuro del iPhone 2026 */}
      <StatusBar style="light" />
      
      <Stack.Navigator
        screenOptions={{
          // Fondo oscuro profundo (OLED Black)
          headerStyle: { 
            backgroundColor: "#020617",
          },
          // Color cian neón para el botón de "Atrás" y títulos
          headerTintColor: "#22d3ee", 
          headerTitleStyle: { 
            fontWeight: "800", 
            fontSize: 18,
            letterSpacing: 0.5,
          },
          // Estilo minimalista de Apple: sin bordes ni sombras pesadas
          headerShadowVisible: false,
          headerBackTitleVisible: false, // Limpia el botón de atrás para un look más moderno
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ 
            title: "MediQR",
            headerShown: false, // Ocultamos el header en el Home para el efecto de pantalla completa
          }}
        />
        
        <Stack.Screen
          name="Scanner"
          component={ScannerScreen}
          options={{ 
            title: "BIOMETRIC SCAN",
            headerTransparent: true, // Para que la cámara se vea detrás del título
            headerBlurEffect: "dark", // Efecto glassmorphism en el header
          }}
        />
        
        <Stack.Screen
          name="Info"
          component={InfoScreen}
          options={{ 
            title: "PATIENT DATA",
            headerLargeTitle: false, // Mantenemos limpieza visual
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}