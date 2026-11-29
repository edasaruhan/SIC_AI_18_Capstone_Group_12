import { router } from 'expo-router';
import Constants from 'expo-constants';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { UnhookLogo } from '@/components/UnhookLogo';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme/colors';

export default function Settings() {
  const app = useApp();
  const rows = [
    ['apps', 'Whitelist Apps', 'apps'],
    ['options', 'Intervention Preferences', 'review'],
    ['notifications', 'Notifications', 'permissions'],
    ['shield', 'VPN Access', 'throttling'],
    ['lock-closed', 'Privacy Policy', 'review'],
    ['help-circle', 'Help Center', 'review'],
  ] as const;

  const remove = () => Alert.alert(
    'Delete my data?',
    'This deletes UNHOOK data stored on this device. Android system usage history is not deleted.',
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { void app.resetAll(); router.replace('/welcome'); } },
    ],
  );

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <UnhookLogo compact />
      <Text style={s.title}>Settings & Privacy</Text>
      <View style={s.protection}>
        <View style={{ flex: 1 }}><Text style={s.cardTitle}>UNHOOK Protection</Text><Text style={s.muted}>{app.protectionEnabled ? 'Active' : 'Paused'}</Text></View>
        <TouchableOpacity style={[s.switch, app.protectionEnabled && s.switchOn]} onPress={() => app.setProtectionEnabled(!app.protectionEnabled)}>
          <View style={[s.knob, app.protectionEnabled && s.knobOn]} />
        </TouchableOpacity>
      </View>
      {rows.map(([icon, label, target]) => (
        <TouchableOpacity key={label} style={s.row} onPress={() => router.push((target === 'apps' ? '/apps' : target === 'throttling' ? '/throttling' : '/review') as never)}>
          <View style={s.rowIcon}><Ionicons name={icon as never} size={20} color={colors.primary} /></View>
          <Text style={s.rowLabel}>{label}</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.secondary} />
        </TouchableOpacity>
      ))}
      <View style={s.info}><Ionicons name="phone-portrait-outline" size={22} color={colors.success}/><Text style={s.infoText}>On-device processing. Raw usage data is not sent to a server.</Text></View>
      <TouchableOpacity style={s.delete} onPress={remove}><Text style={{ color: colors.pink, fontWeight: '800' }}>Delete My Data</Text></TouchableOpacity>
      <Text style={s.version}>UNHOOK {Constants.expoConfig?.version ?? '1.0.0'}</Text>
    </ScrollView>
  );
}

const s=StyleSheet.create({page:{flex:1,backgroundColor:colors.background},content:{padding:20,paddingBottom:30},title:{fontSize:30,fontWeight:'900',color:colors.navy,marginTop:18,marginBottom:14},protection:{height:76,backgroundColor:'#fff',borderRadius:18,padding:14,marginBottom:12,flexDirection:'row',alignItems:'center'},cardTitle:{fontWeight:'900',color:colors.navy,fontSize:16},muted:{color:colors.secondary,marginTop:4},switch:{width:50,height:30,borderRadius:15,backgroundColor:'#D9D5E8',padding:3},switchOn:{backgroundColor:colors.primary},knob:{width:24,height:24,borderRadius:12,backgroundColor:'#fff'},knobOn:{marginLeft:20},row:{height:58,backgroundColor:'#fff',borderRadius:14,paddingHorizontal:12,marginBottom:7,flexDirection:'row',alignItems:'center'},rowIcon:{width:36,height:36,borderRadius:18,backgroundColor:colors.lavender,alignItems:'center',justifyContent:'center',marginRight:10},rowLabel:{flex:1,fontWeight:'800',color:colors.navy},info:{flexDirection:'row',gap:10,backgroundColor:'#ECFBF7',borderRadius:14,padding:14,marginTop:8},infoText:{flex:1,color:'#3E725F',fontWeight:'700'},delete:{height:52,borderRadius:14,borderWidth:1,borderColor:'#F7C1CE',alignItems:'center',justifyContent:'center',marginTop:12,backgroundColor:'#fff'},version:{textAlign:'center',color:colors.secondary,marginTop:16}});
