
import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { AutoText } from '../../components/common/AutoText';
import { UserProfile } from '../../types/profile';
import { saveProfile } from '../../services/profileService';

interface Props {
  initialPhone: string;
  existingProfile?: UserProfile | null;
  onComplete: (profile: UserProfile) => void;
}

const GENDERS = ['Male', 'Female', 'Other'];
const TIERS: UserProfile['tierLevel'][] = ['NATIONAL', 'STATE', 'DISTRICT', 'MANDAL'];

export const ProfileFormScreen: React.FC<Props> = ({
  initialPhone,
  existingProfile,
  onComplete,
}) => {
  const [form, setForm] = useState<UserProfile>(
    existingProfile ?? {
      fullName: '',
      age: '',
      gender: 'Male',
      phoneNumber: initialPhone,
      email: '',
      designation: '',
      partyPosition: '',
      tierLevel: 'MANDAL',
      state: 'Andhra Pradesh',
      district: '',
      mandal: '',
      address: '',
      photoUri: null,
    }
  );

  const [saving, setSaving] = useState(false);
  const [showDone, setShowDone] = useState(false);

  const pickPhoto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!res.canceled) {
      setForm((prev) => ({ ...prev, photoUri: res.assets[0].uri }));
    }
  };

  const handleSave = async () => {
    if (!form.fullName.trim() || !form.phoneNumber.trim()) return;
    setSaving(true);
    try {
      const saved = await saveProfile(form);
      setShowDone(true);
      setTimeout(() => {
        setShowDone(false);
        onComplete(saved);
      }, 900);
    } catch (e) {
      console.error('Profile save error:', e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AutoText style={styles.heading}>Create Your Profile</AutoText>

      <TouchableOpacity style={styles.photoBtn} onPress={pickPhoto}>
        {form.photoUri ? (
          <Image source={{ uri: form.photoUri }} style={styles.avatar} resizeMode="cover" />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="camera" size={32} color="#1B3B2B" />
            <AutoText style={styles.photoText}>Add Photo</AutoText>
          </View>
        )}
      </TouchableOpacity>

      <TextInput style={styles.input} placeholder="Full Name *" value={form.fullName} onChangeText={(v) => setForm({ ...form, fullName: v })} />
      <View style={styles.row}>
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="Age" keyboardType="numeric" value={form.age} onChangeText={(v) => setForm({ ...form, age: v })} />
        <TextInput style={[styles.input, { flex: 2 }]} placeholder="Phone Number *" keyboardType="phone-pad" value={form.phoneNumber} onChangeText={(v) => setForm({ ...form, phoneNumber: v })} />
      </View>

      <AutoText style={styles.label}>Gender</AutoText>
      <View style={styles.chipRow}>
        {GENDERS.map((g) => (
          <TouchableOpacity key={g} style={[styles.chip, form.gender === g && styles.chipActive]} onPress={() => setForm({ ...form, gender: g })}>
            <AutoText style={[styles.chipText, form.gender === g && styles.chipTextActive]}>{g}</AutoText>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput style={styles.input} placeholder="Email Address" keyboardType="email-address" value={form.email} onChangeText={(v) => setForm({ ...form, email: v })} />
      <TextInput style={styles.input} placeholder="Designation" value={form.designation} onChangeText={(v) => setForm({ ...form, designation: v })} />
      <TextInput style={styles.input} placeholder="Party Position" value={form.partyPosition} onChangeText={(v) => setForm({ ...form, partyPosition: v })} />

      <AutoText style={styles.label}>Level</AutoText>
      <View style={styles.chipRow}>
        {TIERS.map((t) => (
          <TouchableOpacity key={t} style={[styles.chip, form.tierLevel === t && styles.chipActive]} onPress={() => setForm({ ...form, tierLevel: t })}>
            <AutoText style={[styles.chipText, form.tierLevel === t && styles.chipTextActive]}>{t}</AutoText>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.row}>
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="State" value={form.state} onChangeText={(v) => setForm({ ...form, state: v })} />
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="District" value={form.district} onChangeText={(v) => setForm({ ...form, district: v })} />
      </View>
      <TextInput style={styles.input} placeholder="Mandal / Place" value={form.mandal} onChangeText={(v) => setForm({ ...form, mandal: v })} />
      <TextInput style={[styles.input, { minHeight: 80, textAlignVertical: 'top' }]} multiline placeholder="Full Address" value={form.address} onChangeText={(v) => setForm({ ...form, address: v })} />

      <TouchableOpacity style={[styles.saveBtn, saving && { opacity: 0.6 }]} disabled={saving} onPress={handleSave}>
        <Ionicons name="checkmark-circle" size={22} color="#fff" />
        <AutoText style={styles.saveText}>{saving ? 'Saving...' : 'Save Profile & Continue'}</AutoText>
      </TouchableOpacity>

      <Modal visible={showDone} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="checkmark-circle" size={60} color="#668D2D" />
            <AutoText style={styles.modalTitle}>Profile Saved!</AutoText>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, maxWidth: 600, width: '100%', alignSelf: 'center', gap: 12, paddingBottom: 40 },
  heading: { fontSize: 24, fontWeight: '700', color: '#1B3B2B', textAlign: 'center', marginBottom: 4 },
  photoBtn: { alignSelf: 'center', marginBottom: 6 },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 2, borderColor: '#1B3B2B' },
  avatarPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#E9F2E1', justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: '#1B3B2B' },
  photoText: { fontSize: 12, color: '#1B3B2B', fontWeight: '600', marginTop: 2 },
  row: { flexDirection: 'row', gap: 10 },
  input: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#D0D7D2', borderRadius: 12, padding: 14, fontSize: 16 },
  label: { fontSize: 14, fontWeight: '700', color: '#1B3B2B', marginTop: 4 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: '#D0D7D2', backgroundColor: '#fff' },
  chipActive: { backgroundColor: '#1B3B2B', borderColor: '#1B3B2B' },
  chipText: { fontSize: 13, color: '#1B3B2B', fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  saveBtn: { backgroundColor: '#1B3B2B', paddingVertical: 16, borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 8 },
  saveText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { backgroundColor: '#FAF8F5', padding: 28, borderRadius: 18, alignItems: 'center', gap: 8 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#1B3B2B' },
});
