import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function ScannerScreen({ navigation }) {
  const [permiso, solicitarPermiso] = useCameraPermissions();
  const [escaneado, setEscaneado] = useState(false);
  const [buscando, setBuscando] = useState(false);

  const alEscanear = async ({ data }) => {
    if (escaneado || buscando) return;
    setEscaneado(true);
    setBuscando(true);

    try {
      const userId = data.trim();
      const snap = await getDoc(doc(db, "users", userId));

      if (snap.exists()) {
        navigation.navigate("Info", {
          userData: snap.data(),
          userId,
        });
      } else {
        alert("Código QR no registrado en la red médica.");
        setEscaneado(false);
      }
    } catch (err) {
      alert("Error de red. Verifique su conexión satelital.");
      setEscaneado(false);
    } finally {
      setBuscando(false);
    }
  };

  if (!permiso) {
    return (
      <View style={s.centro}>
        <ActivityIndicator size="large" color="#22d3ee" />
      </View>
    );
  }

  if (!permiso.granted) {
    return (
      <View style={s.centro}>
        <Ionicons name="lock-closed-outline" size={64} color="#64748b" />
        <Text style={s.textoError}>ACCESO RESTRINGIDO</Text>
        <Text style={s.texto}>Se requiere autorización de cámara para el escaneo biométrico.</Text>
        <TouchableOpacity style={s.botonPermiso} onPress={solicitarPermiso}>
          <Text style={s.botonPermisoTexto}>AUTORIZAR ACCESO</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={s.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        onBarcodeScanned={escaneado ? undefined : alEscanear}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      />

      {/* Capas de oscurecimiento laterales para centrar la atención (Letterbox) */}
      <View style={s.overlayTop} />
      <View style={s.overlayBottom} />
      <View style={s.overlayLeft} />
      <View style={s.overlayRight} />

      {/* Marco de Escaneo de Precisión */}
      <View style={s.marcoContainer}>
        <View style={s.marco}>
          <View style={[s.corner, s.topLeft]} />
          <View style={[s.corner, s.topRight]} />
          <View style={[s.corner, s.bottomLeft]} />
          <View style={[s.corner, s.bottomRight]} />
          {buscando && <View style={s.scanLine} />}
        </View>
      </View>

      {/* Indicador de Estado Flotante */}
      <View style={s.mensajeContainer}>
        {buscando ? (
          <>
            <ActivityIndicator size="small" color="#22d3ee" />
            <Text style={s.mensajeTexto}>  DECODIFICANDO...</Text>
          </>
        ) : (
          <>
            <MaterialCommunityIcons name="viewfinder" size={20} color="#22d3ee" />
            <Text style={s.mensajeTexto}>  ALINEAR CÓDIGO QR</Text>
          </>
        )}
      </View>

      {/* Botón Reset (Solo si falló o terminó) */}
      {escaneado && !buscando && (
        <TouchableOpacity style={s.botonRe} onPress={() => setEscaneado(false)}>
          <Ionicons name="refresh" size={20} color="#020617" />
          <Text style={s.botonReTexto}>  REINTENTAR</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  centro: { 
    flex: 1, justifyContent: "center", alignItems: "center", 
    padding: 40, backgroundColor: "#020617" 
  },
  texto: { color: "#64748b", textAlign: "center", fontSize: 14, marginTop: 15, lineHeight: 22 },
  textoError: { fontSize: 18, fontWeight: "800", color: "#f8fafc", letterSpacing: 2 },
  botonPermiso: { 
    backgroundColor: "#22d3ee", paddingVertical: 16, paddingHorizontal: 30, 
    borderRadius: 16, marginTop: 30 
  },
  botonPermisoTexto: { color: "#020617", fontWeight: "700", letterSpacing: 1 },
  
  // Estética de Enfoque (Capa oscura alrededor del cuadro)
  overlayTop: { position: 'absolute', top: 0, left: 0, right: 0, height: '30%', backgroundColor: 'rgba(0,0,0,0.6)' },
  overlayBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%', backgroundColor: 'rgba(0,0,0,0.6)' },
  overlayLeft: { position: 'absolute', top: '30%', left: 0, width: (width - 260) / 2, height: 260, backgroundColor: 'rgba(0,0,0,0.6)' },
  overlayRight: { position: 'absolute', top: '30%', right: 0, width: (width - 260) / 2, height: 260, backgroundColor: 'rgba(0,0,0,0.6)' },

  marcoContainer: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  marco: { width: 260, height: 260, justifyContent: 'center', alignItems: 'center' },
  
  // Esquinas del escáner estilo "Pro"
  corner: { position: 'absolute', width: 40, height: 40, borderColor: '#22d3ee', borderWidth: 4 },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 20 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 20 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 20 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 20 },

  scanLine: { width: '90%', height: 2, backgroundColor: '#22d3ee', position: 'absolute', shadowColor: '#22d3ee', shadowOpacity: 1, shadowRadius: 10, elevation: 5 },

  mensajeContainer: {
    position: "absolute",
    bottom: 140,
    alignSelf: "center",
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 40,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(34, 211, 238, 0.3)",
  },
  mensajeTexto: { color: "#22d3ee", fontSize: 13, fontWeight: "800", letterSpacing: 1 },
  
  botonRe: {
    position: "absolute",
    bottom: 50,
    alignSelf: "center",
    backgroundColor: "#22d3ee",
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 35,
    borderRadius: 20,
    alignItems: 'center',
  },
  botonReTexto: { color: "#020617", fontWeight: "800", fontSize: 14 },
});