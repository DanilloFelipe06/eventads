// src/services/notificationService.js
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { collection, addDoc, serverTimestamp, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';

// Define como a notificação se comporta com o app aberto (foreground)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Pede permissão (chamar uma vez quando o app abre logado)
export async function configurarNotificacoes() {
  const { status: existente } = await Notifications.getPermissionsAsync();
  let status = existente;
  if (existente !== 'granted') {
    const req = await Notifications.requestPermissionsAsync();
    status = req.status;
  }
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('eventos', {
      name: 'Eventos',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  return status === 'granted';
}

// Grava no histórico (Firestore) e dispara a notificação local
export async function registrarNotificacao(ownerId, { titulo, corpo, tipo = 'novo' }) {
  // 1. salva no histórico
  await addDoc(collection(db, 'notifications'), {
    ownerId,
    titulo,
    corpo,
    tipo,                 // 'novo' | 'atualizado'
    createdAt: Date.now(),
    criadoEm: serverTimestamp(),
  });
  // 2. dispara a notificação local
  await Notifications.scheduleNotificationAsync({
    content: { title: titulo, body: corpo },
    trigger: null,
  });
}

// Histórico em tempo real, mais novas primeiro
export function subscribeNotificacoes(ownerId, callback, onError) {
  const q = query(collection(db, 'notifications'), where('ownerId', '==', ownerId));
  return onSnapshot(
    q,
    (snap) => {
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      lista.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      callback(lista);
    },
    onError
  );
}