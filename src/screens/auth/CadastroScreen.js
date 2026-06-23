// src/screens/auth/CadastroScreen.js
import { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { cadastrar, traduzErro } from '../../services/authService';

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleCadastro() {
    if (!nome || !email || !senha) return Alert.alert('Atenção', 'Preencha todos os campos.');
    if (senha.length < 6) return Alert.alert('Atenção', 'A senha deve ter pelo menos 6 caracteres.');
    setLoading(true);
    try {
      await cadastrar({ nome: nome.trim(), email: email.trim(), senha });
    } catch (e) {
       console.log('CADASTRO ERRO >>>', e.code, '|', e.message);
      Alert.alert('Erro', `${traduzErro(e.code)}\n\n[${e.code || 'sem code'}]`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Criar Conta</Text>
        <Text style={styles.sub}>Preencha os dados para se cadastrar</Text>

        <Input label="Nome completo" placeholder="Digite seu nome" autoCapitalize="words" value={nome} onChangeText={setNome} />
        <Input label="E-mail" placeholder="Digite seu e-mail" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Input label="Senha" placeholder="Digite sua senha" secure value={senha} onChangeText={setSenha} />

        <Button title="Cadastrar" onPress={handleCadastro} loading={loading} />

        <View style={styles.footer}>
          <Text style={styles.muted}>Já possui conta? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.link}>Fazer login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fff' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.text, textAlign: 'center' },
  sub: { color: colors.muted, textAlign: 'center', marginBottom: 28 },
  link: { color: colors.primary, fontWeight: '600' },
  muted: { color: colors.muted },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});