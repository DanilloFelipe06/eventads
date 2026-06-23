// src/components/DateTimePickerField.js
import { useState } from 'react';
import { View, Text, TouchableOpacity, Platform, Modal, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { colors } from '../theme/colors';

export function fmtData(d) {
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}
export function fmtHora(d) {
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function DateTimePickerField({ label, mode, value, onChange, placeholder }) {
  const [show, setShow] = useState(false);
  const [temp, setTemp] = useState(null); // valor provisório enquanto o modal está aberto (iOS)

  const texto = value ? (mode === 'date' ? fmtData(value) : fmtHora(value)) : placeholder;

  function abrir() {
    setTemp(value || new Date());
    setShow(true);
  }

  // Android: o picker é um diálogo nativo próprio; confirma/cancela direto no onChange.
  function onChangeAndroid(event, selected) {
    setShow(false);
    if (event.type === 'set' && selected) onChange(selected);
  }

  // iOS: vai atualizando o valor provisório; só confirma no OK.
  function onChangeIOS(event, selected) {
    if (selected) setTemp(selected);
  }

  function confirmar() {
    if (temp) onChange(temp);
    setShow(false);
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.field} onPress={abrir} activeOpacity={0.7}>
        <Text style={[styles.text, !value && styles.placeholder]}>{texto}</Text>
        <Ionicons name={mode === 'date' ? 'calendar-outline' : 'time-outline'} size={20} color={colors.muted} />
      </TouchableOpacity>

      {/* Android: diálogo nativo, sem modal próprio */}
      {show && Platform.OS === 'android' && (
        <DateTimePicker value={value || new Date()} mode={mode} is24Hour display="default" onChange={onChangeAndroid} />
      )}

      {/* iOS: modal central com spinner full-width */}
      {Platform.OS === 'ios' && (
        <Modal visible={show} transparent animationType="fade" onRequestClose={() => setShow(false)}>
          <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={() => setShow(false)}>
            <TouchableOpacity style={styles.sheet} activeOpacity={1}>
              <DateTimePicker
                value={temp || new Date()}
                mode={mode}
                is24Hour
                display="spinner"
                onChange={onChangeIOS}
                style={styles.picker}
                textColor={colors.text}
              />
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => setShow(false)}>
                  <Text style={styles.cancel}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={confirmar}>
                  <Text style={styles.ok}>OK</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, marginBottom: 16 },
  label: { color: colors.text, fontWeight: '600', marginBottom: 6, fontSize: 14 },
  field: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 1, borderColor: colors.border, borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 14, backgroundColor: '#fff',
  },
  text: { fontSize: 15, color: colors.text },
  placeholder: { color: colors.muted },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 24 },
  sheet: { backgroundColor: '#fff', borderRadius: 16, padding: 12 },
  picker: { width: '100%', alignSelf: 'stretch' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  cancel: { color: colors.muted, fontSize: 16, fontWeight: '600' },
  ok: { color: colors.primary, fontSize: 16, fontWeight: '700' },
});