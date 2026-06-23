// src/components/Button.js
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function Button({ title, onPress, loading, variant = 'primary', disabled }) {
  const isOutline = variant === 'outline';
  return (
    <TouchableOpacity
      style={[styles.btn, isOutline && styles.outline, (disabled || loading) && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? colors.primary : '#fff'} />
      ) : (
        <Text style={[styles.text, isOutline && styles.outlineText]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: colors.primary, borderRadius: 10, paddingVertical: 15, alignItems: 'center', width: '100%' },
  outline: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border },
  disabled: { opacity: 0.6 },
  text: { color: '#fff', fontWeight: '700', fontSize: 16 },
  outlineText: { color: colors.text },
});