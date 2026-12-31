
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SUPPORTED_LANGUAGES } from '../../services/translateService';
import { useLanguage } from '../../context/LanguageContext';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="globe-outline" size={24} color="#1B3B2B" />
        <Text style={styles.title}>Select Language / మీ భాష</Text>
      </View>

      <View style={styles.grid}>
        {SUPPORTED_LANGUAGES.map((item) => {
          const active = language === item.code;
          return (
            <TouchableOpacity
              key={item.code}
              style={[styles.btn, active && styles.activeBtn]}
              onPress={() => setLanguage(item.code)}
            >
              <Text style={[styles.nativeText, active && styles.activeText]}>
                {item.native}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  title: { fontSize: 18, fontWeight: '700', color: '#1B3B2B' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  btn: {
    width: '30%',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#D0D7D2',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  activeBtn: { backgroundColor: '#1B3B2B', borderColor: '#1B3B2B' },
  nativeText: { fontSize: 16, fontWeight: '600', color: '#1B3B2B' },
  activeText: { color: '#FFFFFF' },
});
