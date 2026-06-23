// src/screens/auth/RecuperarSenhaScreen.js
import { useState } from 'react';
import { Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { recuperarSenha, traduzErro } from '../../services/authService';

export default function RecuperarSenhaScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    if (!email) return Alert.alert('Atenção', 'Digite seu e-mail.');
    setLoading(true);
    try {
      await recuperarSenha(email.trim());
      Alert.alert('Pronto', 'Enviamos as instruções para o seu e-mail.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert('Erro', traduzErro(e.code));
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Recuperar Senha</Text>
        <Text style={styles.sub}>Digite seu e-mail para receber instruções de como redefinir sua senha.</Text>

        <Input label="E-mail" placeholder="seu@email.com" keyboardType="email-address" value={email} onChangeText={setEmail} />

        <Button title="Enviar Instruções" onPress={handleReset} loading={loading} />

        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Voltar para o login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fff' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.text, textAlign: 'center' },
  sub: { color: colors.muted, textAlign: 'center', marginBottom: 28 },
  link: { color: colors.primary, fontWeight: '600', textAlign: 'center' },
  back: { marginTop: 24 },
});