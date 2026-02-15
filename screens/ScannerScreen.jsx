import { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";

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
        alert("❌ Código QR no encontrado en el sistema");
        setEscaneado(false);
      }
    } catch (err) {
      alert("❌ Error de conexión. Verifica tu internet.");
      setEscaneado(false);
    } finally {
      setBuscando(false);
    }
  };

  // Permiso cargando
  if (!permiso) {
    return (
      <View style={s.centro}>
        <ActivityIndicator size="large" color="#d32f2f" />
        <Text style={s.texto}>Cargando cámara...</Text>
      </View>
    );
  }

  // Permiso denegado
  if (!permiso.granted) {
    return (
      <View style={s.centro}>
        <Text style={s.textoError}>Sin acceso a la cámara</Text>
        <Text style={s.texto}>
          Necesitamos permiso para usar la cámara y escanear el QR
        </Text>
        <TouchableOpacity style={s.botonPermiso} onPress={solicitarPermiso}>
          <Text style={s.botonPermisoTexto}>Dar permiso de cámara</Text>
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
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
      />

      {/* Marco visual */}
      <View style={s.overlay}>
        <View style={s.marco} />
      </View>

      {/* Mensaje inferior */}
      <View style={s.mensajeContainer}>
        {buscando ? (
          <>
            <ActivityIndicator color="#fff" />
            <Text style={s.mensajeTexto}>  Buscando información...</Text>
          </>
        ) : (
          <Text style={s.mensajeTexto}>
            Apunta al código QR del paciente
          </Text>
        )}
      </View>

      {/* Botón reescanear */}
      {escaneado && !buscando && (
        <TouchableOpacity
          style={s.botonRe}
          onPress={() => setEscaneado(false)}
        >
          <Text style={s.botonReTexto}>🔄  Escanear de nuevo</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  centro: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 16,
    backgroundColor: "#f5f5f5",
  },
  texto: {
    color: "#555",
    textAlign: "center",
    fontSize: 15,
    marginTop: 12,
  },
  textoError: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#d32f2f",
  },
  botonPermiso: {
    backgroundColor: "#d32f2f",
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
  },
  botonPermisoTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  marco: {
    width: 260,
    height: 260,
    borderWidth: 3,
    borderColor: "#d32f2f",
    borderRadius: 12,
    backgroundColor: "transparent",
  },
  mensajeContainer: {
    position: "absolute",
    bottom: 110,
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.65)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  mensajeTexto: {
    color: "#fff",
    fontSize: 16,
  },
  botonRe: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#d32f2f",
    paddingVertical: 13,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  botonReTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});