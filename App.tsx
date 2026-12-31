import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, StatusBar, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LanguageProvider } from './src/context/LanguageContext';
import { LanguageSwitcher } from './src/components/layout/LanguageSwitcher';
import { AutoText } from './src/components/common/AutoText';
import { LoginScreen } from './src/screens/auth/LoginScreen';
import { ProfileFormScreen } from './src/screens/auth/ProfileFormScreen';
import { ReportScreen } from './src/screens/worker/ReportScreen';
import { DashboardScreen } from './src/screens/leader/DashboardScreen';
import { DailyReport } from './src/types/report';
import { UserProfile } from './src/types/profile';
import { createReport, fetchReports } from './src/services/reportService';
import { getProfileByPhone } from './src/services/profileService';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function App() {
  const [step, setStep] = useState<'language' | 'login' | 'profile' | 'home'>('language');
  const [tab, setTab] = useState<'worker' | 'leader'>('worker');
  const [reports, setReports] = useState<DailyReport[]>([]);
  const [phone, setPhone] = useState('');
  const [profile, setProfile] = useState<UserProfile | null>(null);

 useEffect(() => {
  fetchReports().then(setReports);

  AsyncStorage.getItem('@karyatrack_phone').then(async (savedPhone) => {
    if (savedPhone) {
      setPhone(savedPhone);
      const existing = await getProfileByPhone(savedPhone);
      if (existing) {
        setProfile(existing);
        setStep('home');
      }
    }
  });
}, []);

  const handleLogin = async (enteredPhone: string) => {
  setPhone(enteredPhone);
  await AsyncStorage.setItem('@karyatrack_phone', enteredPhone);
  const existing = await getProfileByPhone(enteredPhone);
  if (existing) {
    setProfile(existing);
    setStep('home');
  } else {
    setStep('profile');
  }
};

  return (
    <LanguageProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="dark-content" />

        {step === 'language' && (
          <View style={styles.wrapper}>
            <LanguageSwitcher />
            <TouchableOpacity style={styles.continueBtn} onPress={() => setStep('login')}>
              <AutoText style={styles.continueText}>Continue</AutoText>
              <Ionicons name="arrow-forward" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}

        {step === 'login' && (
          <LoginScreen onChangeLanguage={() => setStep('language')} onLoginSuccess={handleLogin} />
        )}

       {step === 'profile' && (
  <ProfileFormScreen
    initialPhone={phone}
    existingProfile={profile}
    onComplete={async (saved) => {
      await AsyncStorage.setItem('@karyatrack_phone', saved.phoneNumber);
      setProfile(saved);
      setStep('home');
    }}
  />
)}


        {step === 'home' && (
          <View style={{ flex: 1 }}>
            <View style={styles.tabBar}>
              <TouchableOpacity style={[styles.tabBtn, tab === 'worker' && styles.tabActive]} onPress={() => setTab('worker')}>
                <AutoText style={[styles.tabText, tab === 'worker' && styles.tabTextActive]}>Worker Report</AutoText>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.tabBtn, tab === 'leader' && styles.tabActive]} onPress={() => setTab('leader')}>
                <AutoText style={[styles.tabText, tab === 'leader' && styles.tabTextActive]}>Leader View</AutoText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.profileChip} onPress={() => setStep('profile')}>
                <Ionicons name="person-circle-outline" size={22} color="#1B3B2B" />
              </TouchableOpacity>
            </View>

            {tab === 'worker' ? (
              <ReportScreen
                onReportSubmit={async (r) => {
                  await createReport({
                    ...r,
                    workerName: profile?.fullName || r.workerName,
                    role: profile?.designation || profile?.partyPosition || r.role,
                    mandal: profile?.mandal || r.mandal,
                  });
                  const fresh = await fetchReports();
                  setReports(fresh);
                }}
              />
            ) : (
              <DashboardScreen reports={reports} />
            )}
          </View>
        )}
      </SafeAreaView>
    </LanguageProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FAF8F5' },
  wrapper: { flex: 1, justifyContent: 'center', maxWidth: 680, width: '100%', alignSelf: 'center', paddingBottom: 24 },
  continueBtn: { marginHorizontal: 16, marginTop: 12, backgroundColor: '#1B3B2B', paddingVertical: 16, borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  continueText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  tabBar: { flexDirection: 'row', padding: 12, gap: 10, maxWidth: 640, width: '100%', alignSelf: 'center', alignItems: 'center' },
  tabBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, backgroundColor: '#fff', borderWidth: 1, borderColor: '#D0D7D2', alignItems: 'center' },
  tabActive: { backgroundColor: '#1B3B2B', borderColor: '#1B3B2B' },
  tabText: { fontSize: 14, fontWeight: '700', color: '#1B3B2B' },
  tabTextActive: { color: '#fff' },
  profileChip: { padding: 8, backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#D0D7D2' },
});
