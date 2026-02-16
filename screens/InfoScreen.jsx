import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Linking } from "react-native";
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function InfoScreen({ route }) {
  const { userData, userId } = route.params;
  const { personalInfo, medicalInfo, emergencyContacts } = userData;

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Indicador de Status */}
      <View style={s.statusHeader}>
        <Ionicons name="pulse" size={20} color="#ef4444" />
        <Text style={s.statusText}>PROTOCOLO DE EMERGENCIA ACTIVO</Text>
      </View>

      {/* Card de Identidad */}
      <View style={s.card}>
        <View style={s.cardHeader}>
          <Ionicons name="person-outline" size={18} color="#22d3ee" />
          <Text style={s.cardTitle}>IDENTIDAD DEL PACIENTE</Text>
        </View>
        <Text style={s.nombre}>{personalInfo?.fullName}</Text>
        <Text style={s.subDato}>C.I. {personalInfo?.idNumber}</Text>
        
        <View style={s.bloodSection}>
          <Text style={s.bloodLabel}>GRUPO SANGUÍNEO</Text>
          <Text style={s.bloodValue}>{personalInfo?.bloodType}</Text>
        </View>
      </View>

      {/* Card Médica */}
      {medicalInfo?.chronicConditions?.length > 0 && (
        <View style={s.card}>
          <View style={s.cardHeader}>
            <MaterialCommunityIcons name="clipboard-pulse-outline" size={18} color="#ef4444" />
            <Text style={[s.cardTitle, {color: '#ef4444'}]}>ALERTAS CRÍTICAS</Text>
          </View>
          {medicalInfo.chronicConditions.map((c, i) => (
            <View key={i} style={s.conditionBadge}>
              <Text style={s.conditionText}>{c}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Sección Contactos */}
      <Text style={s.sectionLabel}>CONTACTOS DE RESPUESTA INMEDIATA</Text>
      {emergencyContacts?.map((c, i) => (
        <TouchableOpacity 
          key={i} 
          style={s.contactItem} 
          onPress={() => Linking.openURL(`tel:${c.phone}`)}
        >
          <View style={s.contactInfo}>
            <Text style={s.contactRel}>{c.relationship}</Text>
            <Text style={s.contactName}>{c.name}</Text>
            <Text style={s.contactPhone}>{c.phone}</Text>
          </View>
          <View style={s.callAction}>
            <Ionicons name="call" size={22} color="#020617" />
          </View>
        </TouchableOpacity>
      ))}

      <Text style={s.footer}>UUID: {userId} | MediQR v2.6</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617" },
  statusHeader: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: 12, margin: 20, borderRadius: 12,
    borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.3)'
  },
  statusText: { color: '#ef4444', fontWeight: '800', fontSize: 11, marginLeft: 8, letterSpacing: 1 },
  card: { 
    backgroundColor: "rgba(30, 41, 59, 0.5)", marginHorizontal: 20, marginBottom: 20, 
    padding: 20, borderRadius: 24, borderWidth: 1, borderColor: "rgba(255, 255, 255, 0.05)" 
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  cardTitle: { color: "#22d3ee", fontSize: 11, fontWeight: "800", marginLeft: 8, letterSpacing: 1 },
  nombre: { color: "#f8fafc", fontSize: 26, fontWeight: "700" },
  subDato: { color: "#64748b", fontSize: 14, marginTop: 4 },
  bloodSection: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: 'rgba(255, 255, 255, 0.05)' 
  },
  bloodLabel: { color: "#64748b", fontSize: 12, fontWeight: "700" },
  bloodValue: { color: "#ef4444", fontSize: 32, fontWeight: "900" },
  conditionBadge: { 
    backgroundColor: "rgba(239, 68, 68, 0.1)", padding: 12, borderRadius: 12, marginTop: 8 
  },
  conditionText: { color: "#f8fafc", fontWeight: "600" },
  sectionLabel: { color: "#475569", marginHorizontal: 25, marginBottom: 10, fontSize: 11, fontWeight: "800" },
  contactItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: "rgba(30, 41, 59, 0.5)",
    marginHorizontal: 20, marginBottom: 10, padding: 18, borderRadius: 20,
    borderWidth: 1, borderColor: "rgba(255, 255, 255, 0.05)"
  },
  contactInfo: { flex: 1 },
  contactRel: { color: "#22d3ee", fontSize: 10, fontWeight: "800", textTransform: 'uppercase' },
  contactName: { color: "#f8fafc", fontSize: 18, fontWeight: "600" },
  contactPhone: { color: "#64748b", fontSize: 14 },
  callAction: { 
    width: 48, height: 48, borderRadius: 24, backgroundColor: "#22d3ee", 
    justifyContent: 'center', alignItems: 'center' 
  },
  footer: { textAlign: 'center', color: '#1e293b', fontSize: 10, marginTop: 20 }
});