import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { UnhookLogo } from '@/components/UnhookLogo';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme/colors';

export default function Home() {
  const app = useApp();
  const demo = app.mode === 'demo';
  const screen = demo ? 3 * 60 + 24 : null;
  const goal = app.socialGoalMinutes;
  const pct = screen ? Math.round((screen / goal) * 100) : 0;

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <View style={s.top}>
        <UnhookLogo compact />
        <TouchableOpacity style={s.bell}>
          <Ionicons name="notifications-outline" size={22} color={colors.navy} />
        </TouchableOpacity>
      </View>
      {demo && (
        <View style={s.demo}>
          <Text style={s.demoText}>DEMO MODE · DETERMINISTIC SAMPLE DATA</Text>
        </View>
      )}
      <View style={s.greeting}>
        <View>
          <Text style={s.title}>Good morning!</Text>
          <Text style={s.subtitle}>Let's make it a more focused day.</Text>
        </View>
        <Text style={s.date}>Oct 20, 2026⌄</Text>
      </View>
      <View style={s.row}>
        <View style={[s.card, s.flex]}>
          <Ionicons name="phone-portrait" size={20} color={colors.primary} />
          <Text style={s.cardLabel}>Today's Screen Time</Text>
          {demo ? (
            <>
              <Text style={s.big}>3h 24m</Text>
              <Text style={s.muted}>of {goal / 60}h goal</Text>
              <View style={s.progressTrack}>
                <View style={[s.progressFill, { width: `${Math.min(pct, 100)}%` }]} />
              </View>
            </>
          ) : (
            <Text style={s.muted}>Available after Usage Access</Text>
          )}
        </View>
        <TouchableOpacity
          style={[s.card, s.flex]}
          onPress={() => router.push('/intervention')}
        >
          <Ionicons name="pulse" size={20} color={colors.pink} />
          <Text style={s.cardLabel}>Risk Level (demo)</Text>
          {demo ? (
            <>
              <Text style={[s.risk, { color: colors.orange }]}>Medium</Text>
              <Text style={s.muted}>Higher than usual usage at this time.</Text>
            </>
          ) : (
            <Text style={s.muted}>No risk score yet. Available after the risk engine is connected.</Text>
          )}
        </TouchableOpacity>
      </View>
      <View style={s.protection}>
        <Ionicons name="shield-checkmark" size={30} color={colors.success} />
        <View style={{ flex: 1 }}>
          <Text style={s.protectionTitle}>UNHOOK Protection</Text>
          <Text style={s.muted}>Adaptive interventions</Text>
        </View>
        <TouchableOpacity
          style={[s.switch, app.protectionEnabled && s.switchOn]}
          onPress={() => app.setProtectionEnabled(!app.protectionEnabled)}
        >
          <View style={[s.knob, app.protectionEnabled && s.knobOn]} />
        </TouchableOpacity>
      </View>
      <View style={s.sectionHead}>
        <Text style={s.sectionTitle}>Today's Goals</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/goals')}>
          <Text style={s.link}>See Details ›</Text>
        </TouchableOpacity>
      </View>
      <View style={s.row}>
        {[
          {
            name: 'Social Media',
            icon: 'logo-instagram',
            value: demo ? '3h 24m' : '—',
            pct: demo ? 68 : 0,
            color: colors.pink,
          },
          {
            name: 'Night Usage',
            icon: 'moon',
            value: demo ? '1h 12m' : '—',
            pct: demo ? 75 : 0,
            color: colors.primary,
          },
          {
            name: 'Focus Hours',
            icon: 'school',
            value: demo ? '2h 30m' : '—',
            pct: demo ? 78 : 0,
            color: colors.primary,
          },
        ].map((g) => (
          <View key={g.name} style={s.goal}>
            <View style={[s.ring, { borderColor: g.color }]}>
              <Ionicons name={g.icon as never} size={20} color={g.color} />
            </View>
            <Text style={s.goalValue}>{g.value}</Text>
            <Text style={s.goalName}>{g.name}</Text>
          </View>
        ))}
      </View>
      <View style={s.sectionHead}>
        <Text style={s.sectionTitle}>Most Used Apps</Text>
        <View style={s.filters}>
          <Text style={s.filterActive}>Today</Text>
          <Text style={s.filter}>This Week</Text>
        </View>
      </View>
      {(demo
        ? [
            ['Instagram', '1h 28m', colors.pink],
            ['TikTok', '1h 12m', colors.primary],
            ['YouTube', '52m', colors.warning],
            ['X', '24m', colors.navy],
            ['Snapchat', '18m', colors.success],
          ]
        : [[]] as any
      ).map((a: any[]) =>
        a.length ? (
          <TouchableOpacity
            key={a[0]}
            style={s.appRow}
            onPress={() => router.push('/throttling')}
          >
            <View style={[s.appIcon, { backgroundColor: a[2] }]}>
              <Text style={{ color: '#fff', fontWeight: '900' }}>{a[0][0]}</Text>
            </View>
            <Text style={s.appName}>{a[0]}</Text>
            <Text style={s.appValue}>{a[1]}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.secondary} />
          </TouchableOpacity>
        ) : (
          <Text key="empty" style={s.empty}>No usage records yet. Usage Access is required.</Text>
        )
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FBFAFF' },
  content: { padding: 20, paddingBottom: 30 },
  top: { alignItems: 'center', height: 56, justifyContent: 'center' },
  bell: { position: 'absolute', right: 0, top: 12 },
  demo: {
    backgroundColor: '#FFF1DD',
    borderRadius: 12,
    paddingVertical: 7,
    paddingHorizontal: 12,
    alignSelf: 'center',
    marginBottom: 8,
  },
  demoText: { fontSize: 10, fontWeight: '900', color: '#A66A12' },
  greeting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  title: { fontSize: 30, fontWeight: '900', color: colors.navy },
  subtitle: { color: colors.secondary, marginTop: 5 },
  date: {
    fontSize: 12,
    color: colors.navy,
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 12,
  },
  row: { flexDirection: 'row', gap: 10 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
  },
  flex: { flex: 1 },
  cardLabel: {
    fontWeight: '800',
    color: colors.navy,
    marginTop: 5,
  },
  big: {
    fontSize: 27,
    fontWeight: '900',
    color: colors.navy,
    marginTop: 8,
  },
  muted: {
    color: colors.secondary,
    fontSize: 12,
    marginTop: 4,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ECEAF6',
    marginTop: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  risk: {
    fontSize: 20,
    fontWeight: '900',
    marginTop: 8,
  },
  protection: {
    height: 72,
    marginTop: 12,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  protectionTitle: {
    fontWeight: '800',
    color: colors.navy,
  },
  switch: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#D9D5E8',
    padding: 3,
  },
  switchOn: {
    backgroundColor: colors.primary,
  },
  knob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  knobOn: {
    marginLeft: 20,
  },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.navy,
  },
  link: {
    color: colors.primary,
    fontWeight: '700',
  },
  goal: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 14,
  },
  ring: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 7,
    borderLeftColor: '#ECEAF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalValue: {
    fontWeight: '900',
    color: colors.navy,
    marginTop: 8,
  },
  goalName: {
    fontSize: 12,
    color: colors.secondary,
    marginTop: 3,
  },
  filters: { flexDirection: 'row', gap: 6 },
  filterActive: {
    backgroundColor: colors.primary,
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
    fontWeight: '800',
  },
  filter: {
    color: colors.secondary,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  appRow: {
    height: 54,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 10,
  },
  appIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    flex: 1,
    fontWeight: '800',
    color: colors.navy,
  },
  appValue: {
    color: colors.navy,
    fontWeight: '700',
  },
  empty: {
    color: colors.secondary,
    padding: 14,
    textAlign: 'center',
  },
});
