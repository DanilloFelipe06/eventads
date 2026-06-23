// src/screens/events/EdicaoEventoScreen.js
import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import Input from '../../components/Input';
import ImagePickerField from '../../components/ImagePickerField';
import { registrarNotificacao } from '../../services/notificationService';
import { escolherImagem, uploadImagem } from '../../services/imageService';
import Button from '../../components/Button';
import DateTimePickerField, { fmtData, fmtHora } from '../../components/DateTimePickerField';
import { atualizarEvento } from '../../services/eventService';
import { useAuth } from '../../contexts/AuthContext';

// "15/09/2026" + "10:00" -> Date (pra pré-preencher o picker)
function parseStrParaDate(dataStr, horaStr) {
  if (!dataStr) return null;
  const [dia, mes, ano] = dataStr.split('/').map(Number);
  const [h, min] = (horaStr || '00:00').split(':').map(Number);
  const d = new Date(ano, (mes || 1) - 1, dia || 1, h || 0, min || 0);
  return isNaN(d.getTime()) ? null : d;
}

export default function EdicaoEventoScreen({ route, navigation }) {
  const { evento } = route.params;
  const { user } = useAuth();
  const dataInicial = parseStrParaDate(evento.data, evento.hora);

  const [titulo, setTitulo] = useState(evento.titulo || '');
  const [descricao, setDescricao] = useState(evento.descricao || '');
  const [data, setData] = useState(dataInicial);
  const [hora, setHora] = useState(dataInicial);
  const [imagemUri, setImagemUri] = useState(evento.imagemUrl || null);
  const [imagemTrocada, setImagemTrocada] = useState(false);
  const [imgLoading, setImgLoading] = useState(false);
  const [local, setLocal] = useState(evento.local || '');
  const [loading, setLoading] = useState(false);

  async function handleEscolherImagem() {
    try {
      const asset = await escolherImagem();
      if (asset) {
        setImagemUri(asset.uri);
        setImagemTrocada(true); // marca que precisa subir de novo
      }
    } catch (e) {
      Alert.alert('Atenção', e.message);
    }
  }

  async function handleAtualizar() {
    if (!titulo || !data || !hora || !local) {
      return Alert.alert('Atenção', 'Preencha título, data, hora e local.');
    }
    setLoading(true);
    try {
      let imagemUrl = evento.imagemUrl || '';
      if (imagemTrocada && imagemUri) {
        setImgLoading(true);
        imagemUrl = await uploadImagem(imagemUri);
        setImgLoading(false);
      }
      await atualizarEvento(evento.id, {
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        data: fmtData(data),
        hora: fmtHora(hora),
        local: local.trim(),
        imagemUrl,
      });
      await registrarNotificacao(user.uid, {
        titulo: 'Evento atualizado',
        corpo: titulo.trim(),
        tipo: 'atualizado',
      });
      Alert.alert('Pronto', 'Evento atualizado!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      console.log('EDICAO ERRO >>>', e.message);
      Alert.alert('Erro', e.message || 'Não foi possível atualizar o evento.');
    } finally {
      setLoading(false);
      setImgLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editar Evento</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <ImagePickerField label="Trocar imagem" uri={imagemUri} loading={imgLoading} onPick={handleEscolherImagem} />
        <Input label="Título do evento" placeholder="Digite o título" value={titulo} onChangeText={setTitulo} autoCapitalize="sentences" />
        <Input label="Descrição" placeholder="Descreva o evento" value={descricao} onChangeText={setDescricao}
          autoCapitalize="sentences" multiline numberOfLines={4} style={{ height: 90, textAlignVertical: 'top' }} />

        <View style={styles.row}>
          <DateTimePickerField label="Data" mode="date" value={data} onChange={setData} placeholder="DD/MM/AAAA" />
          <View style={{ width: 12 }} />
          <DateTimePickerField label="Hora" mode="time" value={hora} onChange={setHora} placeholder="HH:MM" />
        </View>

        <Input label="Local" placeholder="Digite o local" value={local} onChangeText={setLocal} autoCapitalize="sentences" />

        <Button title="Atualizar Evento" onPress={handleAtualizar} loading={loading} />
      </ScrollView>
    </KeyboardAvoidingView>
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
  row: { flexDirection: 'row' },
});