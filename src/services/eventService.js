// src/services/eventService.js
import {
  collection, addDoc, doc, getDoc, updateDoc, deleteDoc,
  query, where, onSnapshot, serverTimestamp, getCountFromServer
} from 'firebase/firestore';
import { db } from '../config/firebase';


const EVENTS = 'events';

// "15/09/2026" + "19:00" -> epoch ms (pra ordenar e achar o próximo evento depois)
export function parseDataHora(data, hora) {
  const [dia, mes, ano] = (data || '').split('/').map(Number);
  const [h, min] = (hora || '00:00').split(':').map(Number);
  const d = new Date(ano, (mes || 1) - 1, dia || 1, h || 0, min || 0);
  return isNaN(d.getTime()) ? null : d.getTime();
}

export function criarEvento(dados, ownerId) {
  return addDoc(collection(db, EVENTS), {
    ...dados,
    ownerId,
    dataHora: parseDataHora(dados.data, dados.hora),
    criadoEm: serverTimestamp(),
  });
}

export async function buscarEvento(id) {
  const snap = await getDoc(doc(db, EVENTS, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export function atualizarEvento(id, dados) {
  return updateDoc(doc(db, EVENTS, id), {
    ...dados,
    dataHora: parseDataHora(dados.data, dados.hora),
  });
}

export function excluirEvento(id) {
  return deleteDoc(doc(db, EVENTS, id));
}

// Tempo real: dispara o callback com a lista a cada mudança. Retorna o unsubscribe.
export function subscribeEventos(ownerId, callback, onError) {
  const q = query(collection(db, EVENTS), where('ownerId', '==', ownerId));
  return onSnapshot(
    q,
    (snap) => {
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      lista.sort((a, b) => (a.dataHora || Infinity) - (b.dataHora || Infinity));
      callback(lista);
    },
    onError
  );
}

export async function contarEventos(ownerId) {
  const q = query(collection(db, 'events'), where('ownerId', '==', ownerId));
  const snap = await getCountFromServer(q);
  return snap.data().count;
}