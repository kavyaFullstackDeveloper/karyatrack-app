import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { AutoText } from '../../components/common/AutoText';
import { DailyReport } from '../../types/report';

export const ReportScreen: React.FC<{ onReportSubmit: (r: DailyReport) => Promise<void> | void }> = ({
  onReportSubmit,
}) => {
  const [note, setNote] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [locationText, setLocationText] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleGetLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;
    const loc = await Location.getCurrentPositionAsync({});
    setLocationText(`${loc.coords.latitude.toFixed(4)}, ${loc.coords.longitude.toFixed(4)}`);
  };

  const handlePickPhoto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!res.canceled) {
      setPhotoUri(res.assets[0].uri);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRec =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) return;
    const rec = new SpeechRec();
    rec.lang = 'te-IN';
    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onresult = (e: any) => {
      const spoken = e.results[0][0].transcript;
      setNote((prev) => (prev ? `${prev} ${spoken}` : spoken));
    };
    rec.start();
  };

  const handleSubmit = async () => {
    if (!note.trim()) return;
    await onReportSubmit({
      id: Date.now().toString(),
      workerName: 'Ground Worker',
      role: 'Mandal Worker',
      mandal: 'Bhattiprolu Mandal',
      note,
      photoUri,
      gps: locationText,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setNote('');
    setPhotoUri(null);
    setLocationText(null);
    setShowSuccess(true); // Show Popup!
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AutoText style={styles.heading}>Daily Work Report</AutoText>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.iconCard} onPress={handlePickPhoto}>
          <Ionicons name="camera" size={32} color="#1B3B2B" />
          <AutoText style={styles.cardLabel}>Photo</AutoText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconCard, isListening && styles.listeningCard]}
          onPress={handleVoiceInput}
        >
          <Ionicons name="mic" size={32} color={isListening ? '#fff' : '#ED8053'} />
          <AutoText style={[styles.cardLabel, isListening && { color: '#fff' }]}>
            {isListening ? 'Listening...' : 'Speak'}
          </AutoText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconCard} onPress={handleGetLocation}>
          <Ionicons name="location" size={32} color="#668D2D" />
          <AutoText style={styles.cardLabel}>Location</AutoText>
        </TouchableOpacity>
      </View>

      {locationText && (
        <View style={styles.badge}>
          <Ionicons name="checkmark-circle" size={18} color="#668D2D" />
          <AutoText style={styles.badgeText}>{`GPS: ${locationText}`}</AutoText>
        </View>
      )}

      {/* Full Image without cropping */}
      {photoUri && (
        <View style={styles.previewBox}>
          <Image source={{ uri: photoUri }} style={styles.preview} resizeMode="contain" />
        </View>
      )}

      <TextInput
        style={styles.textBox}
        multiline
        placeholder="Speak or type today's work..."
        value={note}
        onChangeText={setNote}
      />

      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Ionicons name="send" size={20} color="#fff" />
        <AutoText style={styles.submitText}>Submit Report</AutoText>
      </TouchableOpacity>

      {/* Success Popup Modal */}
      <Modal visible={showSuccess} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="checkmark-circle" size={64} color="#668D2D" />
            <AutoText style={styles.modalTitle}>Report Submitted!</AutoText>
            <AutoText style={styles.modalSub}>Your daily report has been saved successfully.</AutoText>
            <TouchableOpacity style={styles.modalBtn} onPress={() => setShowSuccess(false)}>
              <AutoText style={styles.modalBtnText}>OK</AutoText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, maxWidth: 600, width: '100%', alignSelf: 'center', gap: 16 },
  heading: { fontSize: 24, fontWeight: '700', color: '#1B3B2B', textAlign: 'center', marginTop: 10 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  iconCard: { flex: 1, backgroundColor: '#fff', borderRadius: 16, paddingVertical: 20, alignItems: 'center', borderWidth: 1.5, borderColor: '#D0D7D2', gap: 8 },
  listeningCard: { backgroundColor: '#ED8053', borderColor: '#ED8053' },
  cardLabel: { fontSize: 15, fontWeight: '600', color: '#1B3B2B' },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#E9F2E1', padding: 10, borderRadius: 10 },
  badgeText: { color: '#1B3B2B', fontWeight: '600' },
  previewBox: { width: '100%', backgroundColor: '#F1F3F2', borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: '#D0D7D2' },
  preview: { width: '100%', height: 320 },
  textBox: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 1.5, borderColor: '#D0D7D2', padding: 16, minHeight: 120, fontSize: 17, textAlignVertical: 'top' },
  submitBtn: { backgroundColor: '#1B3B2B', paddingVertical: 16, borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  submitText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  modalCard: { backgroundColor: '#FAF8F5', borderRadius: 20, padding: 28, alignItems: 'center', width: '100%', maxWidth: 360, gap: 10 },
  modalTitle: { fontSize: 22, fontWeight: '700', color: '#1B3B2B' },
  modalSub: { fontSize: 15, color: '#5A6B60', textAlign: 'center', marginBottom: 8 },
  modalBtn: { backgroundColor: '#1B3B2B', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 12 },
  modalBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
