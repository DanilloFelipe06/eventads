// src/services/imageService.js
import * as ImagePicker from 'expo-image-picker';

const CLOUD_NAME = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.EXPO_PUBLIC_CLOUDINARY_PRESET;

// Abre a galeria e retorna o asset selecionado (ou null se cancelar)
export async function escolherImagem() {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) {
    throw new Error('Permissão de acesso às fotos negada.');
  }
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [16, 9],
    quality: 0.7,
  });
  if (result.canceled) return null;
  return result.assets[0]; // { uri, ... }
}

// Sobe a imagem pro Cloudinary e devolve a URL pública (https)
export async function uploadImagem(uri) {
  const formData = new FormData();
  formData.append('file', {
    uri,
    type: 'image/jpeg',
    name: `evento_${Date.now()}.jpg`,
  });
  formData.append('upload_preset', UPLOAD_PRESET);

  const resp = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: formData,
  });
  const data = await resp.json();
  if (!resp.ok || !data.secure_url) {
    console.log('CLOUDINARY ERRO >>>', data);
    throw new Error(data.error?.message || 'Falha no upload da imagem.');
  }
  return data.secure_url;
}