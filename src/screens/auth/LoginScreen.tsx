
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AutoText } from '../../components/common/AutoText';

interface Props {
  onChangeLanguage: () => void;
  onLoginSuccess: (phone: string) => void;
}

export const LoginScreen: React.FC<Props> = ({ onChangeLanguage, onLoginSuccess }) => {
  const [phone, setPhone] = useState('');

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.langBtn} onPress={onChangeLanguage}>
        <Ionicons name="globe-outline" size={20} color="#1B3B2B" />
        <AutoText style={styles.langBtnText}>Change Language</AutoText>
      </TouchableOpacity>

      <Ionicons name="people-circle-outline" size={72} color="#1B3B2B" style={styles.icon} />
      <AutoText style={styles.title}>Login with Mobile Number</AutoText>

      <TextInput
        style={styles.input}
        placeholder="9876543210"
        keyboardType="phone-pad"
        maxLength={10}
        value={phone}
        onChangeText={setPhone}
      />

      <TouchableOpacity
        style={[styles.btn, phone.length < 10 && styles.btnDisabled]}
        disabled={phone.length < 10}
        onPress={() => onLoginSuccess(phone)}
      >
        <AutoText style={styles.btnText}>Send OTP & Continue</AutoText>
        <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', maxWidth: 480, width: '100%', alignSelf: 'center' },
  langBtn: { position: 'absolute', top: 24, right: 20, flexDirection: 'row', alignItems: 'center', gap: 6, padding: 10, backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: '#ddd' },
  langBtnText: { fontSize: 14, color: '#1B3B2B', fontWeight: '600' },
  icon: { alignSelf: 'center', marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#1B3B2B', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#1B3B2B', borderRadius: 14, padding: 16, fontSize: 20, textAlign: 'center', marginBottom: 16, letterSpacing: 2 },
  btn: { backgroundColor: '#1B3B2B', paddingVertical: 16, borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnDisabled: { backgroundColor: '#9AA8A0' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
