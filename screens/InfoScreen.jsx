import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
} from "react-native";

export default function InfoScreen({ route }) {
  const { userData, userId } = route.params;
  const { personalInfo, medicalInfo, emergencyContacts } = userData;

  const llamar = (telefono) => {
    const numero = telefono.replace(/\s/g, "");
    Linking.openURL(`tel:${numero}`).catch(() =>
      Alert.alert("Error", "No se pudo realizar la llamada")
    );
  };

  return (
    <ScrollView style={s.container}>

      {/* Alerta */}
      <View style={s.alerta}>
        <Text style={s.alertaTexto}>🚨  INFORMACIÓN DE EMERGENCIA</Text>
      </View>

      {/* Datos personales */}
      <View style={s.card}>
        <Text style={s.cardTitulo}>👤 Datos Personales</Text>
        <Fila label="Nombre" valor={personalInfo?.fullName} />
        <Fila label="CI" valor={personalInfo?.idNumber} />
        <View style={s.fila}>
          <Text style={s.label}>Tipo de Sangre</Text>
          <Text style={[s.valor, s.sangre]}>
            {personalInfo?.bloodType}
          </Text>
        </View>
      </View>

      {/* Condiciones médicas */}
      {medicalInfo?.chronicConditions?.length > 0 && (
        <View style={s.card}>
          <Text style={s.cardTitulo}>🏥 Condiciones Médicas</Text>
          {medicalInfo.chronicConditions.map((c, i) => (
            <Text key={i} style={s.condicion}>• {c}</Text>
          ))}
        </View>
      )}

      {/* Contactos de emergencia */}
      {emergencyContacts?.length > 0 && (
        <View style={s.card}>
          <Text style={s.cardTitulo}>📞 Contactos de Emergencia</Text>
          {emergencyContacts.map((c, i) => (
            <View key={i} style={s.contactoCard}>
              <View style={{ flex: 1 }}>
                <Text style={s.contactoNombre}>{c.name}</Text>
                <Text style={s.contactoRel}>{c.relationship}</Text>
                <Text style={s.contactoTel}>{c.phone}</Text>
              </View>
              <TouchableOpacity
                style={s.btnLlamar}
                onPress={() => llamar(c.phone)}
              >
                <Text style={s.btnLlamarTexto}>📱 Llamar</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Botón emergencia principal */}
      {emergencyContacts?.length > 0 && (
        <TouchableOpacity
          style={s.btnEmergencia}
          onPress={() => llamar(emergencyContacts[0].phone)}
        >
          <Text style={s.btnEmergenciaTexto}>
            🚨  LLAMAR CONTACTO PRINCIPAL
          </Text>
        </TouchableOpacity>
      )}

      <Text style={s.footer}>ID: {userId}</Text>

    </ScrollView>
  );
}

function Fila({ label, valor }) {
  return (
    <View style={s.fila}>
      <Text style={s.label}>{label}</Text>
      <Text style={s.valor}>{valor}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  alerta: {
    backgroundColor: "#ffebee",
    borderLeftWidth: 5,
    borderLeftColor: "#d32f2f",
    margin: 14,
    padding: 14,
    borderRadius: 8,
  },
  alertaTexto: {
    color: "#d32f2f",
    fontWeight: "bold",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    margin: 14,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  cardTitulo: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  fila: {
    flexDirection: "row",
    marginBottom: 8,
  },
  label: {
    width: 120,
    fontSize: 15,
    color: "#777",
    fontWeight: "600",
  },
  valor: {
    flex: 1,
    fontSize: 15,
    color: "#222",
  },
  sangre: {
    color: "#d32f2f",
    fontWeight: "bold",
    fontSize: 18,
  },
  condicion: {
    fontSize: 15,
    color: "#333",
    marginBottom: 6,
  },
  contactoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  contactoNombre: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#222",
  },
  contactoRel: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },
  contactoTel: {
    fontSize: 14,
    color: "#1976d2",
    marginTop: 2,
  },
  btnLlamar: {
    backgroundColor: "#43a047",
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  btnLlamarTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  btnEmergencia: {
    backgroundColor: "#d32f2f",
    margin: 14,
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    elevation: 4,
  },
  btnEmergenciaTexto: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  footer: {
    textAlign: "center",
    color: "#bbb",
    fontSize: 12,
    padding: 16,
  },
});