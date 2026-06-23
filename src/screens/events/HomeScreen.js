// src/screens/events/HomeScreen.js
import { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { useAuth } from '../../contexts/AuthContext';
import { subscribeEventos } from '../../services/eventService';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const unsub = subscribeEventos(
      user.uid,
      (lista) => { setEventos(lista); setLoading(false); },
      () => setLoading(false)
    );
    return unsub;
  }, [user]);

  // primeiro nome só
  const primeiroNome = (user?.displayName || 'Usuário').split(' ')[0];

  // próximo evento = o mais cedo com dataHora no futuro; se não houver futuro, pega o primeiro da lista
  const agora = Date.now();
  const futuros = eventos.filter((e) => (e.dataHora || 0) >= agora);
  const proximo = futuros[0] || eventos[0] || null;

  function irParaEventos() {
    navigation.navigate('Eventos', { screen: 'ListaEventos' });
  }
  function novoEvento() {
    navigation.navigate('Eventos', { screen: 'CadastroEvento' });
  }

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <View>
          <Text style={styles.ola}>Olá, {primeiroNome} 👋</Text>
          <Text style={styles.sub}>Seja bem-vindo!</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Notificações')}>
          <Ionicons name="notifications-outline" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Card contador */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Eventos cadastrados</Text>
          {loading ? (
            <ActivityIndicator color={colors.primary} style={{ marginTop: 8 }} />
          ) : (
            <Text style={styles.contador}>{eventos.length}</Text>
          )}
          <Text style={styles.cardSub}>eventos</Text>
        </View>

        {/* Card próximo evento */}
        <Text style={styles.secaoTitulo}>Próximo evento</Text>
        {proximo ? (
          <TouchableOpacity style={styles.proximoCard} activeOpacity={0.85}
            onPress={() => navigation.navigate('Eventos', { screen: 'DetalhesEvento', params: { evento: proximo } })}>
            <View style={styles.thumb}>
              {proximo.imagemUrl ? (
                <Image source={{ uri: proximo.imagemUrl }} style={styles.thumbImg} resizeMode="cover" />
              ) : (
                <Ionicons name="calendar" size={26} color={colors.primary} />
              )}
            </View>
            <View style={styles.proximoInfo}>
              <Text style={styles.proximoTitulo} numberOfLines={2}>{proximo.titulo}</Text>
              <Text style={styles.proximoMeta}>📅 {proximo.data}   🕐 {proximo.hora}</Text>
              <Text style={styles.proximoMeta} numberOfLines={1}>📍 {proximo.local}</Text>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.vazioCard}>
            <Text style={styles.vazioTxt}>Nenhum evento por enquanto.</Text>
          </View>
        )}

        {/* Atalhos */}
        <View style={styles.atalhos}>
          <TouchableOpacity style={styles.atalho} onPress={novoEvento} activeOpacity={0.85}>
            <Ionicons name="add-circle-outline" size={28} color={colors.primary} />
            <Text style={styles.atalhoTitulo}>Novo Evento</Text>
            <Text style={styles.atalhoSub}>Cadastrar evento</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.atalho} onPress={irParaEventos} activeOpacity={0.85}>
            <Ionicons name="list-outline" size={28} color={colors.primary} />
            <Text style={styles.atalhoTitulo}>Ver Eventos</Text>
            <Text style={styles.atalhoSub}>Ver todos</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F5F6FA' },
  header: {
    backgroundColor: colors.primary, paddingTop: 56, paddingBottom: 20, paddingHorizontal: 20,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  ola: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  sub: { color: '#fff', opacity: 0.85, marginTop: 2 },
  container: { padding: 20 },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 24,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  cardLabel: { fontSize: 13, color: colors.muted },
  contador: { fontSize: 40, fontWeight: 'bold', color: colors.primary, marginTop: 4 },
  cardSub: { fontSize: 13, color: colors.muted },
  secaoTitulo: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 10 },
  proximoCard: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 12, gap: 12, marginBottom: 24,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  thumb: { width: 64, height: 64, borderRadius: 10, backgroundColor: '#EEF0FF', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  thumbImg: { width: '100%', height: '100%' },
  proximoInfo: { flex: 1 },
  proximoTitulo: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 4 },
  proximoMeta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  vazioCard: { backgroundColor: '#fff', borderRadius: 14, padding: 24, alignItems: 'center', marginBottom: 24 },
  vazioTxt: { color: colors.muted },
  atalhos: { flexDirection: 'row', gap: 12 },
  atalho: {
    flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 16, alignItems: 'center', gap: 4,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 1,
  },
  atalhoTitulo: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: 4 },
  atalhoSub: { fontSize: 11, color: colors.muted },
});