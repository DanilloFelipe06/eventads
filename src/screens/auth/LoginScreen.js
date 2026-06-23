// src/screens/auth/LoginScreen.js
import { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { entrar, traduzErro } from '../../services/authService';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !senha) return Alert.alert('Atenção', 'Preencha e-mail e senha.');
    setLoading(true);
    try {
      await entrar({ email: email.trim(), senha });
    } catch (e) {
      Alert.alert('Erro', traduzErro(e.code));
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.logo}>Event<Text style={{ color: colors.text }}>ADS</Text></Text>
        <Text style={styles.title}>Bem-vindo de volta!</Text>
        <Text style={styles.sub}>Faça login para continuar</Text>

        <Input label="E-mail" placeholder="seu@email.com" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Input label="Senha" placeholder="••••••••" secure value={senha} onChangeText={setSenha} />

        <TouchableOpacity style={styles.forgot} onPress={() => navigation.navigate('RecuperarSenha')}>
          <Text style={styles.link}>Esqueceu sua senha?</Text>
        </TouchableOpacity>

        <Button title="Entrar" onPress={handleLogin} loading={loading} />

        <View style={styles.footer}>
          <Text style={styles.muted}>Não possui conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
            <Text style={styles.link}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fff' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  logo: { fontSize: 32, fontWeight: 'bold', color: colors.primary, textAlign: 'center' },
  title: { fontSize: 18, fontWeight: '600', color: colors.text, textAlign: 'center', marginTop: 16 },
  sub: { color: colors.muted, textAlign: 'center', marginBottom: 28 },
  forgot: { alignSelf: 'flex-start', marginBottom: 20 },
  link: { color: colors.primary, fontWeight: '600' },
  muted: { color: colors.muted },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});