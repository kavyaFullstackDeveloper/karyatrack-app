
import React from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AutoText } from '../../components/common/AutoText';
import { DailyReport } from '../../types/report';

interface Props {
  reports: DailyReport[];
}

export const DashboardScreen: React.FC<Props> = ({ reports }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AutoText style={styles.heading}>Leader Dashboard</AutoText>
      <AutoText style={styles.subHeading}>District / Mandal Live Reports</AutoText>

      {/* Summary Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <AutoText style={styles.statNum}>{String(reports.length)}</AutoText>
          <AutoText style={styles.statLabel}>Reports Today</AutoText>
        </View>
        <View style={styles.statCard}>
          <AutoText style={styles.statNum}>{String(reports.filter((r) => r.gps).length)}</AutoText>
          <AutoText style={styles.statLabel}>GPS Verified</AutoText>
        </View>
      </View>

      {/* Reports Feed */}
      {reports.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="document-text-outline" size={40} color="#9AA8A0" />
          <AutoText style={styles.emptyText}>No reports submitted yet</AutoText>
        </View>
      ) : (
        reports.map((item) => (
          <View key={item.id} style={styles.reportCard}>
            <View style={styles.cardHeader}>
              <AutoText style={styles.workerName}>{item.workerName}</AutoText>
              <AutoText style={styles.timeText}>{item.submittedAt}</AutoText>
            </View>
            <AutoText style={styles.metaText}>{`${item.role} • ${item.mandal}`}</AutoText>
            <AutoText style={styles.noteText}>{item.note}</AutoText>
            {item.gps && (
              <View style={styles.gpsBadge}>
                <Ionicons name="location" size={14} color="#668D2D" />
                <AutoText style={styles.gpsText}>{item.gps}</AutoText>
              </View>
            )}
            {item.photoUri && (
  <Image source={{ uri: item.photoUri }} style={styles.thumb} resizeMode="contain" />
)}

          </View>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, maxWidth: 640, width: '100%', alignSelf: 'center', gap: 14 },
  heading: { fontSize: 24, fontWeight: '700', color: '#1B3B2B', textAlign: 'center' },
  subHeading: { fontSize: 14, color: '#5A6B60', textAlign: 'center', marginTop: -8 },
  statsRow: { flexDirection: 'row', gap: 12, marginVertical: 6 },
  statCard: { flex: 1, backgroundColor: '#1B3B2B', borderRadius: 14, padding: 16, alignItems: 'center' },
  statNum: { fontSize: 28, fontWeight: '800', color: '#FFFFFF' },
  statLabel: { fontSize: 13, color: '#E0E8E2', marginTop: 4 },
  emptyBox: { backgroundColor: '#fff', borderRadius: 14, padding: 32, alignItems: 'center', gap: 8, borderWidth: 1, borderColor: '#E0E5E2' },
  emptyText: { color: '#5A6B60', fontSize: 15 },
  reportCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#D0D7D2', gap: 6 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  workerName: { fontSize: 17, fontWeight: '700', color: '#1B3B2B' },
  timeText: { fontSize: 12, color: '#666' },
  metaText: { fontSize: 13, color: '#668D2D', fontWeight: '600' },
  noteText: { fontSize: 15, color: '#222', marginTop: 4 },
  gpsBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  gpsText: { fontSize: 12, color: '#668D2D', fontWeight: '600' },
  thumb: { width: '100%', height: 320, borderRadius: 10, marginTop: 8, backgroundColor: '#F1F3F2' },
});
