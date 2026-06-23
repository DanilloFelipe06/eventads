// src/screens/events/EventosScreen.js
import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { useAuth } from '../../contexts/AuthContext';
import { subscribeEventos, excluirEvento } from '../../services/eventService';

export default function EventosScreen({ navigation }) {
  const { user } = useAuth();
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const unsub = subscribeEventos(
      user.uid,
      (lista) => { setEventos(lista); setLoading(false); },
      (e) => {
        console.log('LISTA ERRO >>>', e.code, e.message);
        setLoading(false);
        Alert.alert('Erro', 'Não foi possível carregar os eventos.');
      }
    );
    return unsub;
  }, [user]);

  function confirmarExclusao(item) {
    Alert.alert('Excluir evento', `Deseja excluir "${item.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir', style: 'destructive',
        onPress: () => excluirEvento(item.id).catch(() => Alert.alert('Erro', 'Não foi possível excluir.')),
      },
    ]);
  }

  function renderCard({ item }) {
    return (
      <TouchableOpacity style={styles.card} activeOpacity={0.85}
        onPress={() => navigation.navigate('DetalhesEvento', { evento: item })}>
       <View style={styles.thumb}>
          {item.imagemUrl ? (
            <Image source={{ uri: item.imagemUrl }} style={styles.thumbImg} resizeMode="cover" />
          ) : (
            <Ionicons name="calendar" size={26} color={colors.primary} />
          )}
        </View>
        <View style={styles.info}>
          <Text style={styles.titulo} numberOfLines={2}>{item.titulo}</Text>
          <Text style={styles.meta}>📅 {item.data || '—'}   🕐 {item.hora || '—'}</Text>
          <Text style={styles.meta} numberOfLines={1}>📍 {item.local || '—'}</Text>
          <View style={styles.actions}>
             <TouchableOpacity style={styles.editBtn}
              onPress={() => navigation.navigate('EdicaoEvento', { evento: item })}>
              <Text style={styles.editTxt}>Editar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.delBtn} onPress={() => confirmarExclusao(item)}>
              <Text style={styles.delTxt}>Excluir</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  if (loading) {
    return <View style={styles.center}><ActivityIndicator color={colors.primary} size="large" /></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Eventos</Text>
        <TouchableOpacity onPress={() => navigation.navigate('CadastroEvento')}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={eventos}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={eventos.length === 0 ? styles.emptyWrap : styles.listWrap}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="calendar-outline" size={56} color={colors.muted} />
            <Text style={styles.emptyTitle}>Nenhum evento cadastrado</Text>
            <Text style={styles.emptySub}>Toque no + para criar o primeiro.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6FA' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  header: {
    backgroundColor: colors.primary, paddingTop: 56, paddingBottom: 16, paddingHorizontal: 20,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  listWrap: { padding: 16, gap: 12 },
  emptyWrap: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  card: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 12, gap: 12,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  thumb: { width: 64, height: 64, borderRadius: 10, backgroundColor: '#EEF0FF', alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1 },
  thumbImg: { width: '100%', height: '100%' },
  titulo: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 4 },
  meta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 16, marginTop: 8 },
  editBtn: {}, editTxt: { color: colors.primary, fontWeight: '600' },
  delBtn: {}, delTxt: { color: colors.danger, fontWeight: '600' },
  empty: { alignItems: 'center', gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: 8 },
  emptySub: { color: colors.muted },
});