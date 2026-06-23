// src/components/ImagePickerField.js
import { View, Text, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function ImagePickerField({ label, uri, loading, onPick }) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TouchableOpacity style={styles.box} onPress={onPick} activeOpacity={0.8} disabled={loading}>
        {loading ? (
          <ActivityIndicator color={colors.primary} />
        ) : uri ? (
          <Image source={{ uri }} style={styles.preview} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={32} color={colors.primary} />
            <Text style={styles.txt}>Selecionar imagem</Text>
            <Text style={styles.sub}>Toque para escolher</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: { color: colors.text, fontWeight: '600', marginBottom: 6, fontSize: 14 },
  box: {
    height: 160, borderRadius: 12, borderWidth: 2, borderColor: colors.primary,
    borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#F7F7FF', overflow: 'hidden',
  },
  placeholder: { alignItems: 'center', gap: 4 },
  txt: { color: colors.primary, fontWeight: '700', marginTop: 4 },
  sub: { color: colors.muted, fontSize: 12 },
  preview: { width: '100%', height: '100%' },
});