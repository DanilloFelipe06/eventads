// src/screens/SplashScreen.js
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>EventADS</Text>
      <Text style={styles.sub}>Gestão de Eventos Acadêmicos</Text>
      <ActivityIndicator color="#fff" style={{ marginTop: 24 }} />
      <Text style={styles.loading}>Carregando...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  logo: { color: '#fff', fontSize: 36, fontWeight: 'bold' },
  sub: { color: '#fff', opacity: 0.85, marginTop: 8 },
  loading: { color: '#fff', opacity: 0.8, marginTop: 12 },
});