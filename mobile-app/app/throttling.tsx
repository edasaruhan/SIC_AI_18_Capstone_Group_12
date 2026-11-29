import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme/colors';

export default function Throttling() {
  const app = useApp();
  const [active, setActive] = useState(app.mode === 'demo' && app.vpnAuthorized);
  const [paused, setPaused] = useState(false);

  const end = () => {
    setActive(false);
    setPaused(false);
    Alert.alert('Throttling ended', 'Traffic controls are released.');
  };

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <Text style={s.title}>Progressive Throttling</Text>
      <View style={[s.status, app.mode === 'demo' ? s.demoStatus : s.realStatus]}>
        <Ionicons name={active ? 'speedometer' : 'shield-checkmark'} size={28} color={active ? colors.primary : colors.success} />
        <View style={{ flex: 1 }}>
          <Text style={s.statusTitle}>{active ? (paused ? 'Paused for 30 minutes' : 'Simulation Active') : 'No Active Throttling'}</Text>
          <Text style={s.statusText}>{app.mode === 'demo' ? 'Demo state — no network control' : 'Native VPN control not implemented'}</Text>
        </View>
      </View>

      <View style={s.speedometer}>
        <View style={s.speedCircle}>
          <Text style={s.level}>{active ? (paused ? 'PAUSED' : 'MILD') : 'NORMAL'}</Text>
          <Text style={s.levelName}>Throttling level</Text>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>Why is this activated?</Text>
        <Text style={s.text}>This screen explains the behavioral threshold in a demo session. It does not report measured network speed.</Text>
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>Affected Apps</Text>
        {['Instagram', 'TikTok', 'YouTube'].map(appName => (
          <View style={s.app} key={appName}>
            <Ionicons name="apps" size={18} color={colors.primary} />
            <Text style={{ flex: 1, fontWeight: '800', color: colors.navy }}>{appName}</Text>
            <Text style={s.whitelist}>Not whitelisted</Text>
          </View>
        ))}
      </View>

      {app.vpnAuthorized ? (
        <>
          <TouchableOpacity style={s.primary} onPress={() => { setActive(true); setPaused(false); }}>
            <Text style={s.primaryText}>Simulate Throttling</Text>
          </TouchableOpacity>
          {active && (
            <TouchableOpacity style={s.secondary} onPress={() => setPaused(true)}>
              <Text style={s.secondaryText}>Pause for 30 Minutes</Text>
            </TouchableOpacity>
          )}
          {active && (
            <TouchableOpacity style={s.end} onPress={end}>
              <Text style={s.endText}>End Throttling</Text>
            </TouchableOpacity>
          )}
        </>
      ) : (
        <View style={s.notice}>
          <Text style={s.noticeText}>VPN authorization is required. This native action is unavailable.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 54, paddingBottom: 40 },
  title: { fontSize: 30, fontWeight: '900', color: colors.navy, marginBottom: 16 },
  status: { minHeight: 76, borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  demoStatus: { backgroundColor: '#FFF1DD' },
  realStatus: { backgroundColor: '#ECFBF7' },
  statusTitle: { fontWeight: '900', color: colors.navy },
  statusText: { color: colors.secondary, fontSize: 12, marginTop: 4 },
  speedometer: { height: 220, alignItems: 'center', justifyContent: 'center' },
  speedCircle: { width: 170, height: 170, borderRadius: 85, borderWidth: 14, borderColor: colors.primary, borderBottomColor: '#ECEAF6', alignItems: 'center', justifyContent: 'center' },
  level: { fontSize: 24, fontWeight: '900', color: colors.navy },
  levelName: { color: colors.secondary, marginTop: 4 },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 12 },
  cardTitle: { fontSize: 17, fontWeight: '900', color: colors.navy },
  text: { color: colors.secondary, lineHeight: 21, marginTop: 8 },
  app: { height: 42, flexDirection: 'row', alignItems: 'center', gap: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  whitelist: { color: colors.secondary, fontSize: 11 },
  primary: { height: 56, borderRadius: 28, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  primaryText: { color: '#fff', fontWeight: '900', fontSize: 17 },
  secondary: { height: 52, borderRadius: 26, borderWidth: 2, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  secondaryText: { color: colors.primary, fontWeight: '900' },
  end: { height: 52, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  endText: { color: colors.pink, fontWeight: '900' },
  notice: { backgroundColor: '#FFF1DD', borderRadius: 14, padding: 14 },
  noticeText: { color: '#A66A12', fontWeight: '700' },
});
