// src/components/Input.js
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function Input({ label, secure, ...props }) {
  const [hidden, setHidden] = useState(secure);
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.field}>
        <TextInput
          style={styles.input}
          placeholderTextColor={colors.muted}
          secureTextEntry={hidden}
          autoCapitalize="none"
          {...props}
        />
        {secure ? (
          <TouchableOpacity onPress={() => setHidden((h) => !h)}>
            <Ionicons name={hidden ? 'eye-off' : 'eye'} size={20} color={colors.muted} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%', marginBottom: 16 },
  label: { color: colors.text, fontWeight: '600', marginBottom: 6, fontSize: 14 },
  field: {
    flexDirection: 'row', alignItems: 'center', borderWidth: 1,
    borderColor: colors.border, borderRadius: 10, paddingHorizontal: 14, backgroundColor: '#fff',
  },
  input: { flex: 1, paddingVertical: 14, fontSize: 15, color: colors.text },
});