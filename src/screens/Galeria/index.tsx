import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  Dimensions,
  Modal,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from "./styles";

type FotoType = {
  id: string;
  uri: string;
  legenda: string;
  data: string;
  location?: {
    latitude: number;
    longitude: number;
  }
};

export function GaleriaScreen({ route, navigation }: any) {
  const [fotos, setFotos] = useState<FotoType[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFoto, setSelectedFoto] = useState<null | FotoType>(null);
  const [legendaInput, setLegendaInput] = useState("");
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      carregarFotos();
    }, [])
  );

  const carregarFotos = async () => {
    setLoading(true);
    try {
      const fotosJson = await AsyncStorage.getItem('@fotos');
      if (fotosJson) {
        const fotosArray = JSON.parse(fotosJson);
        setFotos(fotosArray);
      }
    } catch (err) {
      console.error('Erro ao carregar fotos:', err);
      Alert.alert('Erro', 'Não foi possível carregar as fotos');
    } finally {
      setLoading(false);
    }
  };

  const numColumns = 2;
  const imageSize = Dimensions.get('window').width / numColumns - 16;

  const handleImagePress = (foto: FotoType) => {
    setSelectedFoto(foto);
    setLegendaInput(foto.legenda || "");
    setModalVisible(true);
  };

  const handleSaveLegenda = async () => {
    if (!selectedFoto) return;

    Keyboard.dismiss();

    try {
      const fotosAtualizadas = fotos.map(f =>
        f.id === selectedFoto.id ? { ...f, legenda: legendaInput } : f
      );
      await AsyncStorage.setItem('@fotos', JSON.stringify(fotosAtualizadas));

      setFotos(fotosAtualizadas);
      Alert.alert('Sucesso', 'Legenda atualizada com sucesso!');
      setModalVisible(false);
    } catch (err) {
      console.error('Erro ao salvar legenda:', err);
      Alert.alert('Erro', 'Não foi possível salvar a legenda');
    }
  };

  const handleDeleteLegenda = async () => {
    if (!selectedFoto) return;

    Keyboard.dismiss();

    try {
      const fotosAtualizadas = fotos.map(f =>
        f.id === selectedFoto.id ? { ...f, legenda: "" } : f
      );
      await AsyncStorage.setItem('@fotos', JSON.stringify(fotosAtualizadas));

      setFotos(fotosAtualizadas);
      setLegendaInput("");
      Alert.alert('Sucesso', 'Legenda removida!');
    } catch (err) {
      console.error('Erro ao remover legenda:', err);
      Alert.alert('Erro', 'Não foi possível remover a legenda');
    }
  };

  const handleDeleteFoto = async () => {
    if (!selectedFoto) return;

    Keyboard.dismiss();

    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir esta foto? Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              const fotosAtualizadas = fotos.filter(f => f.id !== selectedFoto.id);
              await AsyncStorage.setItem('@fotos', JSON.stringify(fotosAtualizadas));

              setFotos(fotosAtualizadas);
              setModalVisible(false);
              Alert.alert('Sucesso', 'Foto excluída com sucesso!');
            } catch (err) {
              console.error('Erro ao excluir foto:', err);
              Alert.alert('Erro', 'Não foi possível excluir a foto');
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#8ED36D" />
        <Text style={{ marginTop: 10, fontSize: 16 }}>Carregando fotos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {fotos.length === 0 ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", width: "100%" }}>
          <Ionicons name="images-outline" size={70} color="#999" />
          <Text style={{ marginTop: 12, fontSize: 20, color: "#999", textAlign: "center" }}>
            Nenhuma Imagem Encontrada. Clique na câmera para adicionar fotos à sua galeria.
          </Text>
        </View>
      ) : (
        <FlatList
          data={fotos}
          keyExtractor={item => item.id}
          numColumns={numColumns}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleImagePress(item)}>
              <Image
                source={{ uri: item.uri }}
                style={{ width: imageSize, height: imageSize, borderRadius: 12, margin: 8 }}
              />
            </TouchableOpacity>
          )}
          contentContainerStyle={{ alignItems: 'center' }}
        />
      )}

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => {
          Keyboard.dismiss();
          setModalVisible(false);
        }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.7)' }}>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
            >
              <View style={{ backgroundColor: '#fff', borderRadius: 20, width: '90%', maxWidth: 400, overflow: 'hidden', position: 'relative' }}>

                <TouchableOpacity
                  onPress={() => {
                    Keyboard.dismiss();
                    setModalVisible(false);
                  }}
                  style={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    zIndex: 10,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    borderRadius: 20,
                    width: 32,
                    height: 32,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Ionicons name="close" size={20} color="#fff" />
                </TouchableOpacity>

                {selectedFoto && (
                  <Image
                    source={{ uri: selectedFoto.uri }}
                    style={{ width: '100%', height: 300, backgroundColor: '#f0f0f0' }}
                    resizeMode="cover"
                  />
                )}

                <View style={{ padding: 20 }}>

                  {selectedFoto && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 6 }}>
                      <Ionicons name="calendar-outline" size={18} color="#666" />
                      <Text style={{ color: '#666', fontSize: 14 }}>{selectedFoto.data}</Text>
                    </View>
                  )}

                  {selectedFoto?.location && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 6 }}>
                      <Ionicons name="location-outline" size={18} color="#666" />
                      <Text style={{ color: '#666', fontSize: 14 }}>
                        {selectedFoto.location.latitude.toFixed(4)}, {selectedFoto.location.longitude.toFixed(4)}
                      </Text>
                    </View>
                  )}

                  <TextInput
                    placeholder="Digite a legenda..."
                    placeholderTextColor="#999"
                    value={legendaInput}
                    onChangeText={setLegendaInput}
                    multiline
                    numberOfLines={3}
                    blurOnSubmit
                    returnKeyType="done"
                    onSubmitEditing={() => Keyboard.dismiss()}
                    style={{
                      borderWidth: 1,
                      borderColor: '#ccc',
                      borderRadius: 8,
                      padding: 10,
                      marginBottom: 12,
                      width: '100%',
                      backgroundColor: '#fff',
                      textAlignVertical: 'top',
                      minHeight: 80
                    }}
                  />

                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', gap: 10 }}>
                    <TouchableOpacity
                      onPress={handleSaveLegenda}
                      style={{
                        flex: 1,
                        backgroundColor: '#8ED36D',
                        paddingVertical: 12,
                        paddingHorizontal: 16,
                        borderRadius: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                      }}
                    >
                      <Ionicons name="checkmark-circle" size={20} color="#fff" />
                      <Text style={{ color: '#fff', fontWeight: 'bold' }}>Salvar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={handleDeleteLegenda}
                      style={{
                        flex: 1,
                        backgroundColor: '#f0f0f0',
                        paddingVertical: 12,
                        paddingHorizontal: 16,
                        borderRadius: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6
                      }}
                    >
                      <Ionicons name="trash-outline" size={20} color="#666" />
                      <Text style={{ color: '#666', fontWeight: 'bold' }}>Limpar</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={handleDeleteFoto}
                    style={{
                      marginTop: 12,
                      backgroundColor: '#FF6B6B',
                      paddingVertical: 14,
                      paddingHorizontal: 20,
                      borderRadius: 10,
                      width: '100%',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                    }}
                  >
                    <Ionicons name="trash" size={20} color="#fff" />
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                      Excluir Foto
                    </Text>
                  </TouchableOpacity>

                </View>
              </View>
            </KeyboardAvoidingView>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

    </View>
  );
}
