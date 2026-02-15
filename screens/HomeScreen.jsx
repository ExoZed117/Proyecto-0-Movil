import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={s.container}>
      <Text style={s.emoji}>🏥</Text>
      <Text style={s.titulo}>MediQR</Text>
      <Text style={s.subtitulo}>
        Información médica de emergencia
      </Text>

      <TouchableOpacity
        style={s.boton}
        onPress={() => navigation.navigate("Scanner")}
      >
        <Text style={s.botonTexto}>📷  Escanear Código QR</Text>
      </TouchableOpacity>

      <View style={s.infoBox}>
        <Text style={s.infoTexto}>
          Escanea el código QR de un paciente para ver
          su información médica de emergencia
        </Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 12,
  },
  titulo: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#d32f2f",
  },
  subtitulo: {
    fontSize: 16,
    color: "#666",
    marginBottom: 48,
    textAlign: "center",
  },
  boton: {
    backgroundColor: "#d32f2f",
    paddingVertical: 16,
    paddingHorizontal: 36,
    borderRadius: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  botonTexto: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  infoBox: {
    marginTop: 36,
    backgroundColor: "#e3f2fd",
    borderRadius: 10,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#1976d2",
    maxWidth: 300,
  },
  infoTexto: {
    color: "#1976d2",
    fontSize: 14,
    textAlign: "center",
  },
});