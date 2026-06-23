// src/screens/notifications/NotificacoesScreen.js
import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { useAuth } from '../../contexts/AuthContext';
import { subscribeNotificacoes } from '../../services/notificationService';

function tempoRelativo(ts) {
  if (!ts) return '';
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'Agora';
  if (min < 60) return `${min} min atrás`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h}h atrás`;
  const d = Math.floor(h / 24);
  return `${d} dia${d > 1 ? 's' : ''} atrás`;
}

export default function NotificacoesScreen() {
  const { user } = useAuth();
  const [itens, setItens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const unsub = subscribeNotificacoes(
      user.uid,
      (lista) => { setItens(lista); setLoading(false); },
      (e) => { console.log('NOTIF ERRO >>>', e.code, e.message); setLoading(false); }
    );
    return unsub;
  }, [user]);

  function renderItem({ item }) {
    const isUpdate = item.tipo === 'atualizado';
    return (
      <View style={styles.card}>
        <View style={[styles.iconWrap, isUpdate && styles.iconUpdate]}>
          <Ionicons name={isUpdate ? 'create' : 'calendar'} size={20} color={isUpdate ? '#E8A33D' : colors.primary} />
        </View>
        <View style={styles.info}>
          <Text style={styles.titulo}>{item.titulo}</Text>
          <Text style={styles.corpo} numberOfLines={2}>{item.corpo}</Text>
          <Text style={styles.tempo}>{tempoRelativo(item.createdAt)}</Text>
        </View>
      </View>
    );
  }

  if (loading) {
    return <View style={styles.center}><ActivityIndicator color={colors.primary} size="large" /></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notificações</Text>
      </View>
      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={itens.length === 0 ? styles.emptyWrap : styles.listWrap}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="notifications-off-outline" size={56} color={colors.muted} />
            <Text style={styles.emptyTitle}>Nenhuma notificação</Text>
            <Text style={styles.emptySub}>Cadastre um evento para começar.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6FA' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  header: { backgroundColor: colors.primary, paddingTop: 56, paddingBottom: 16, paddingHorizontal: 20 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  listWrap: { padding: 16, gap: 10 },
  emptyWrap: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  card: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 12,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 1,
  },
  iconWrap: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#EEF0FF', alignItems: 'center', justifyContent: 'center' },
  iconUpdate: { backgroundColor: '#FCF3E3' },
  info: { flex: 1 },
  titulo: { fontSize: 14, fontWeight: '700', color: colors.text },
  corpo: { fontSize: 13, color: colors.muted, marginTop: 2 },
  tempo: { fontSize: 11, color: colors.muted, marginTop: 6 },
  empty: { alignItems: 'center', gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: 8 },
  emptySub: { color: colors.muted },
});