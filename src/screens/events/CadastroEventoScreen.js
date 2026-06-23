// src/screens/events/CadastroEventoScreen.js
import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { registrarNotificacao } from '../../services/notificationService';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import ImagePickerField from '../../components/ImagePickerField';
import { escolherImagem, uploadImagem } from '../../services/imageService';
import DateTimePickerField, { fmtData, fmtHora } from '../../components/DateTimePickerField';
import { criarEvento } from '../../services/eventService';

export default function CadastroEventoScreen({ navigation }) {
  const { user } = useAuth();
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [data, setData] = useState(null);   // Date
  const [imagemUri, setImagemUri] = useState(null);   // preview local
  const [imgLoading, setImgLoading] = useState(false);
  const [hora, setHora] = useState(null);    // Date
  const [local, setLocal] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleEscolherImagem() {
    try {
      const asset = await escolherImagem();
      if (asset) setImagemUri(asset.uri);
    } catch (e) {
      Alert.alert('Atenção', e.message);
    }
  }

 async function handleSalvar() {
    if (!titulo || !data || !hora || !local) {
      return Alert.alert('Atenção', 'Preencha título, data, hora e local.');
    }
    setLoading(true);
    try {
      let imagemUrl = '';
      if (imagemUri) {
        setImgLoading(true);
        imagemUrl = await uploadImagem(imagemUri);
        setImgLoading(false);
      }
      await criarEvento({
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        data: fmtData(data),
        hora: fmtHora(hora),
        local: local.trim(),
        imagemUrl,
      }, user.uid);
      await registrarNotificacao(user.uid, {
        titulo: 'Novo evento cadastrado! 🎉',
        corpo: titulo.trim(),
        tipo: 'novo',
      });
      Alert.alert('Pronto', 'Evento cadastrado com sucesso!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      console.log('CADASTRO EVENTO ERRO >>>', e.message);
      Alert.alert('Erro', e.message || 'Não foi possível salvar o evento.');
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
        <Text style={styles.headerTitle}>Novo Evento</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <ImagePickerField label="Imagem do evento" uri={imagemUri} loading={imgLoading} onPick={handleEscolherImagem} />
        <Input label="Título do evento" placeholder="Digite o título" value={titulo} onChangeText={setTitulo} autoCapitalize="sentences" />
        <Input label="Descrição" placeholder="Descreva o evento" value={descricao} onChangeText={setDescricao}
          autoCapitalize="sentences" multiline numberOfLines={4} style={{ height: 90, textAlignVertical: 'top' }} />

        <View style={styles.row}>
          <DateTimePickerField label="Data" mode="date" value={data} onChange={setData} placeholder="DD/MM/AAAA" />
          <View style={{ width: 12 }} />
          <DateTimePickerField label="Hora" mode="time" value={hora} onChange={setHora} placeholder="HH:MM" />
        </View>

        <Input label="Local" placeholder="Digite o local" value={local} onChangeText={setLocal} autoCapitalize="sentences" />

        <Button title="Salvar Evento" onPress={handleSalvar} loading={loading} />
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