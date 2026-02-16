import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        
        <View style={s.header}>
          <View style={s.logoContainer}>
            <MaterialCommunityIcons name="shield-check-outline" size={60} color="#22d3ee" />
          </View>
          <Text style={s.brand}>MediQR</Text>
          <Text style={s.tagline}>SISTEMA MÉDICO HOSPITALARIO</Text>
        </View>

        <View style={s.footer}>
          <TouchableOpacity
            style={s.mainButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Scanner")}
          >
            <LinearGradient
              colors={['#22d3ee', '#0891b2']}
              style={s.gradient}
            >
              <MaterialCommunityIcons name="qrcode-scan" size={24} color="#020617" style={{marginRight: 10}} />
              <Text style={s.buttonText}>Iniciar Escaneo</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={s.legalBox}>
            <Text style={s.legalText}>
              Terminal enlazado a la Red de Emergencias. 
              Protocolo de cifrado 2026 activo.
            </Text>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

// Estilos actualizados para ser más sobrios
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617" },
  content: { flex: 1, paddingHorizontal: 40, justifyContent: 'space-around', alignItems: 'center' },
  header: { alignItems: 'center' },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: "rgba(30, 41, 59, 0.5)",
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: "rgba(34, 211, 238, 0.2)",
    marginBottom: 20,
  },
  brand: { fontSize: 38, fontWeight: "800", color: "#f8fafc", letterSpacing: -1 },
  tagline: { fontSize: 11, color: "#64748b", fontWeight: "700", letterSpacing: 2, marginTop: 5 },
  footer: { width: '100%', gap: 20 },
  mainButton: { width: '100%', height: 65, borderRadius: 20, overflow: 'hidden' },
  gradient: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: "#020617", fontSize: 17, fontWeight: "700" },
  legalBox: { paddingHorizontal: 20 },
  legalText: { color: "#334155", fontSize: 11, textAlign: "center", lineHeight: 16 }
});