// src/screens/profile/PerfilScreen.js
import { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { useAuth } from '../../contexts/AuthContext';
import { sair, recuperarSenha } from '../../services/authService';
import { contarEventos } from '../../services/eventService';

export default function PerfilScreen() {
  const { user } = useAuth();
  const [qtd, setQtd] = useState(null);

  useEffect(() => {
    if (user) contarEventos(user.uid).then(setQtd).catch(() => setQtd(0));
  }, [user]);

  function confirmarLogout() {
    Alert.alert('Sair da conta', 'Tem certeza que deseja sair?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair', style: 'destructive',
        onPress: () => sair().catch(() => Alert.alert('Erro', 'Não foi possível sair.')),
      },
    ]);
  }

  function alterarSenha() {
    if (!user?.email) return;
    Alert.alert('Alterar senha', `Enviar e-mail de redefinição para ${user.email}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Enviar',
        onPress: async () => {
          try {
            await recuperarSenha(user.email);
            Alert.alert('Pronto', 'Enviamos o e-mail de redefinição.');
          } catch {
            Alert.alert('Erro', 'Não foi possível enviar o e-mail.');
          }
        },
      },
    ]);
  }

  const inicial = (user?.displayName || user?.email || '?').charAt(0).toUpperCase();

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meu Perfil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.avatarWrap}>
          {user?.photoURL ? (
            <Image source={{ uri: user.photoURL }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarFallback}><Text style={styles.avatarTxt}>{inicial}</Text></View>
          )}
          <Text style={styles.nome}>{user?.displayName || 'Usuário'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <View style={styles.menu}>
          <Row icon="calendar-outline" titulo="Meus Eventos"
            sub={qtd === null ? 'Carregando...' : `${qtd} evento${qtd === 1 ? '' : 's'} cadastrado${qtd === 1 ? '' : 's'}`} />
          <Row icon="lock-closed-outline" titulo="Alterar Senha" sub="Receber e-mail de redefinição" onPress={alterarSenha} />
          <Row icon="log-out-outline" titulo="Sair da Conta" danger onPress={confirmarLogout} />
        </View>
      </ScrollView>
    </View>
  );
}

function Row({ icon, titulo, sub, onPress, danger }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={onPress ? 0.6 : 1} disabled={!onPress}>
      <Ionicons name={icon} size={22} color={danger ? colors.danger : colors.primary} />
      <View style={styles.rowInfo}>
        <Text style={[styles.rowTitulo, danger && { color: colors.danger }]}>{titulo}</Text>
        {sub ? <Text style={styles.rowSub}>{sub}</Text> : null}
      </View>
      {onPress && !danger ? <Ionicons name="chevron-forward" size={20} color={colors.muted} /> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F5F6FA' },
  header: { backgroundColor: colors.primary, paddingTop: 56, paddingBottom: 16, paddingHorizontal: 20 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  container: { padding: 20 },
  avatarWrap: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  avatarFallback: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: '#fff', fontSize: 36, fontWeight: 'bold' },
  nome: { fontSize: 20, fontWeight: 'bold', color: colors.text, marginTop: 12 },
  email: { fontSize: 14, color: colors.muted, marginTop: 2 },
  menu: { backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F4' },
  rowInfo: { flex: 1 },
  rowTitulo: { fontSize: 15, fontWeight: '600', color: colors.text },
  rowSub: { fontSize: 12, color: colors.muted, marginTop: 2 },
});