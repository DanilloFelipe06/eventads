// src/screens/events/DetalhesEventoScreen.js
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { excluirEvento } from '../../services/eventService';

export default function DetalhesEventoScreen({ route, navigation }) {
  const { evento } = route.params;

  function confirmarExclusao() {
    Alert.alert('Excluir evento', `Deseja excluir "${evento.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir', style: 'destructive',
        onPress: async () => {
          try {
            await excluirEvento(evento.id);
            navigation.goBack();
          } catch {
            Alert.alert('Erro', 'Não foi possível excluir.');
          }
        },
      },
    ]);
  }

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>Detalhes</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.banner}>
          {evento.imagemUrl ? (
            <Image source={{ uri: evento.imagemUrl }} style={styles.bannerImg} resizeMode="cover" />
          ) : (
            <Ionicons name="calendar" size={48} color={colors.primary} />
          )}
        </View>

        <Text style={styles.titulo}>{evento.titulo}</Text>

        <View style={styles.linha}>
          <Ionicons name="calendar-outline" size={18} color={colors.muted} />
          <View>
            <Text style={styles.rotulo}>Data</Text>
            <Text style={styles.valor}>{evento.data || '—'}</Text>
          </View>
        </View>

        <View style={styles.linha}>
          <Ionicons name="time-outline" size={18} color={colors.muted} />
          <View>
            <Text style={styles.rotulo}>Hora</Text>
            <Text style={styles.valor}>{evento.hora || '—'}</Text>
          </View>
        </View>

        <View style={styles.linha}>
          <Ionicons name="location-outline" size={18} color={colors.muted} />
          <View>
            <Text style={styles.rotulo}>Local</Text>
            <Text style={styles.valor}>{evento.local || '—'}</Text>
          </View>
        </View>

        {evento.descricao ? (
          <View style={styles.descBox}>
            <Text style={styles.rotulo}>Descrição</Text>
            <Text style={styles.desc}>{evento.descricao}</Text>
          </View>
        ) : null}

        <View style={styles.botoes}>
          <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('EdicaoEvento', { evento })}>
            <Ionicons name="create-outline" size={18} color={colors.primary} />
            <Text style={styles.editTxt}>Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.delBtn} onPress={confirmarExclusao}>
            <Ionicons name="trash-outline" size={18} color={colors.danger} />
            <Text style={styles.delTxt}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: colors.primary, paddingTop: 56, paddingBottom: 16, paddingHorizontal: 20,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  container: { padding: 20 },
  banner: { height: 140, borderRadius: 14, backgroundColor: '#EEF0FF', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: colors.text, marginBottom: 20 },
  linha: { flexDirection: 'row', gap: 12, alignItems: 'center', marginBottom: 16 },
  rotulo: { fontSize: 12, color: colors.muted },
  valor: { fontSize: 15, color: colors.text, fontWeight: '600' },
  descBox: { marginTop: 4, marginBottom: 24 },
  bannerImg: { width: '100%', height: '100%' },

  desc: { fontSize: 14, color: colors.text, lineHeight: 21, marginTop: 4 },
  botoes: { flexDirection: 'row', gap: 12 },
  editBtn: {
    flex: 1, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.primary, borderRadius: 10, paddingVertical: 14,
  },
  editTxt: { color: colors.primary, fontWeight: '700' },
  delBtn: {
    flex: 1, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.danger, borderRadius: 10, paddingVertical: 14,
  },
  delTxt: { color: colors.danger, fontWeight: '700' },
});