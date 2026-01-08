import React, { useState, useEffect, useRef } from "react";  
import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Text,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location"; 
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from "../../styles/colors";
import { styles } from "./styles";

export function CameraScreen({ navigation }: any) {
  const [permission, requestPermission] = useCameraPermissions();
  const [caption, setCaption] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const [zoom, setZoom] = useState(0);
  const cameraRef = useRef<CameraView>(null);

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission]);

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const toggleFlash = () => {
    setFlash(current => (current === 'off' ? 'on' : 'off'));
  };

  const handleZoomIn = () => {
    setZoom(current => Math.min(current + 0.1, 1));
  };

  const handleZoomOut = () => {
    setZoom(current => Math.max(current - 0.1, 0));
  };

  const takePicture = async () => {
    try {
      if (!cameraRef.current) {
        Alert.alert('Erro', 'Câmera não pronta. Tente novamente.');
        return;
      }
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
      if (!photo?.uri) {
        Alert.alert('Erro', 'Não foi possível obter a foto capturada.');
        return;
      }
      setPhotoUri(photo.uri);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível tirar a foto.');
    }
  };

  const savePhoto = async () => {
    if (!photoUri) return;

    Keyboard.dismiss();

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permissão negada", "Não foi possível acessar sua localização.");
        return;
      }

      const coords = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const novaFoto = {
        id: Date.now().toString(),
        uri: photoUri,
        legenda: caption,
        data: new Date().toLocaleDateString("pt-BR"),
        location: {
          latitude: coords.coords.latitude,
          longitude: coords.coords.longitude,
        },
      };

      const fotosJson = await AsyncStorage.getItem("@fotos");
      const fotos = fotosJson ? JSON.parse(fotosJson) : [];
      fotos.push(novaFoto);
      await AsyncStorage.setItem("@fotos", JSON.stringify(fotos));

      navigation.navigate("Galeria");
      setPhotoUri(null);
      setCaption("");

      Alert.alert("Sucesso", "Foto salva com geolocalização!");
    } catch (e) {
      console.error("Erro ao salvar foto:", e);
      Alert.alert("Erro", "Falha ao salvar foto com localização.");
    }
  };

  const retakePhoto = () => {
    Keyboard.dismiss();
    setPhotoUri(null);
    setCaption('');
  };

  if (!permission) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', padding: 20 }]}>
        <Ionicons name="camera-outline" size={80} color={colors.primary} style={{ marginBottom: 20 }} />
        <Text style={{ fontSize: 18, textAlign: 'center' }}>
          Solicitando permissão da câmera...
        </Text>
      </View>
    );
  }
  
  if (!permission.granted) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', padding: 20 }]}>
        <Ionicons name="camera-outline" size={80} color={colors.primary} style={{ marginBottom: 20 }} />
        <Text style={{ fontSize: 18, marginBottom: 10, textAlign: 'center', fontWeight: 'bold' }}>
          Acesso à câmera necessário
        </Text>
        <Text style={{ fontSize: 14, marginBottom: 30, textAlign: 'center', color: '#666' }}>
          Precisamos de permissão para acessar sua câmera e tirar fotos
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={{
            backgroundColor: colors.primary,
            paddingVertical: 12,
            paddingHorizontal: 30,
            borderRadius: 10,
            elevation: 3
          }}
        >
          <Text style={{ color: colors.white, fontWeight: 'bold', fontSize: 16 }}>
            Conceder Permissão
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.container}>
          <View style={styles.cameraArea}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={{ width: '100%', height: '100%', borderRadius: 12 }} />
            ) : (
              <>
                <CameraView
                  style={{ flex: 1, width: '100%', borderRadius: 12 }}
                  facing={facing}
                  flash={flash}
                  zoom={zoom}
                  ref={cameraRef}
                />

                <View style={{
                  position: 'absolute',
                  right: 20,
                  top: '40%',
                  flexDirection: 'column',
                  gap: 12,
                }}>
                  <TouchableOpacity onPress={handleZoomIn} style={{
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    padding: 10,
                    borderRadius: 25,
                    width: 44,
                    height: 44,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    <Ionicons name="add" size={24} color={colors.white} />
                  </TouchableOpacity>

                  <View style={{
                    backgroundColor: colors.primary,
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 15,
                    minWidth: 50,
                    alignItems: 'center',
                  }}>
                    <Text style={{ color: colors.white, fontSize: 13, fontWeight: 'bold' }}>
                      {(zoom * 10).toFixed(1)}x
                    </Text>
                  </View>

                  <TouchableOpacity onPress={handleZoomOut} style={{
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    padding: 10,
                    borderRadius: 25,
                    width: 44,
                    height: 44,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    <Ionicons name="remove" size={24} color={colors.white} />
                  </TouchableOpacity>
                </View>
              </>
            )}

            {photoUri && (
              <View style={{ position: 'absolute', bottom: 120, left: 20, right: 20 }}>
                <TextInput
                  placeholder="Adicione uma legenda..."
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    fontSize: 15,
                    color: '#333',
                    borderWidth: 1,
                    borderColor: colors.primary,
                  }}
                  placeholderTextColor="#999"
                  value={caption}
                  onChangeText={setCaption}
                  multiline
                  numberOfLines={2}
                  blurOnSubmit
                  returnKeyType="done"
                  onSubmitEditing={() => Keyboard.dismiss()}
                />
              </View>
            )}
          </View>

          <View style={[
            styles.controls,
            photoUri
              ? { flexDirection: 'row', justifyContent: 'space-around' }
              : { flexDirection: 'row', justifyContent: 'center' }
          ]}>
            {photoUri ? (
              <>
                <TouchableOpacity onPress={retakePhoto} style={{
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  paddingHorizontal: 28,
                  paddingVertical: 14,
                  borderRadius: 25,
                  borderWidth: 2,
                  borderColor: colors.primary,
                }}>
                  <Text style={{ color: colors.primary, fontWeight: 'bold', fontSize: 16 }}>
                    Tirar Outra
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={savePhoto} style={{
                  backgroundColor: colors.primary,
                  paddingHorizontal: 28,
                  paddingVertical: 14,
                  borderRadius: 25,
                }}>
                  <Text style={{ color: colors.white, fontWeight: 'bold', fontSize: 16 }}>
                    Salvar
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity onPress={toggleFlash} style={{
                  backgroundColor: flash === 'on' ? colors.primary : 'rgba(0,0,0,0.6)',
                  padding: 12,
                  borderRadius: 30,
                  width: 50,
                  height: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 20,
                }}>
                  <Ionicons
                    name={flash === 'on' ? 'flash' : 'flash-off'}
                    size={26}
                    color={colors.white}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.shutterButton, {
                    backgroundColor: colors.primary,
                    width: 70,
                    height: 70,
                    borderRadius: 35,
                  }]}
                  onPress={takePicture}
                />

                <TouchableOpacity onPress={toggleCameraFacing} style={{
                  backgroundColor: 'rgba(0,0,0,0.6)',
                  padding: 12,
                  borderRadius: 30,
                  width: 50,
                  height: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 20,
                }}>
                  <Ionicons name="camera-reverse" size={26} color={colors.white} />
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}
