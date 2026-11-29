import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { UnhookLogo } from '@/components/UnhookLogo';
import { colors } from '@/theme/colors';

export default function Welcome() {
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <UnhookLogo compact />
    <View style={s.hero}><View style={s.phone}><Text style={s.phoneText}>Less{ '\n'}Scrolling{ '\n'}More{ '\n'}Living</Text><View style={s.shield}><Text style={s.shieldText}>♧</Text></View></View></View>
    <Text style={s.title}>Take back control{ '\n'}of <Text style={{color:colors.primary}}>your digital life</Text></Text>
    <Text style={s.description}>UNHOOK uses explainable, on-device behavioral insights and gentle interventions to support healthier phone use.</Text>
    <View style={s.cards}><View style={s.card}><Ionicons name="stats-chart" size={26} color={colors.primary}/><Text style={s.cardText}>Personalized{ '\n'}AI insights</Text></View><View style={s.card}><Feather name="activity" size={26} color={colors.success}/><Text style={s.cardText}>Gentle step-by-{ '\n'}step intervention</Text></View><View style={s.card}><Ionicons name="shield-checkmark" size={26} color={colors.primary}/><Text style={s.cardText}>Privacy-first{ '\n'}on-device support</Text></View></View>
    <TouchableOpacity style={s.primary} onPress={() => router.push('/permissions')}><Text style={s.primaryText}>Get Started</Text><Feather name="arrow-right" size={22} color="#fff" /></TouchableOpacity>
    <TouchableOpacity onPress={() => router.push('/review')}><Text style={s.link}>How it works ›</Text></TouchableOpacity>
  </ScrollView>;
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#FBFAFF'},content:{padding:24,paddingBottom:40,alignItems:'center'},hero:{height:210,width:'100%',marginVertical:16,alignItems:'center',justifyContent:'center'},phone:{width:145,height:190,borderRadius:34,borderWidth:5,borderColor:'#1D2C68',backgroundColor:'#DDE9FF',alignItems:'center',justifyContent:'center',transform:[{rotate:'-5deg'}]},phoneText:{textAlign:'center',color:colors.secondary,fontSize:17,lineHeight:25},shield:{position:'absolute',right:-18,bottom:20,width:58,height:58,borderRadius:29,backgroundColor:colors.success,justifyContent:'center',alignItems:'center'},shieldText:{fontSize:25,color:'#fff'},title:{fontSize:36,lineHeight:42,textAlign:'center',fontWeight:'900',color:colors.navy,marginBottom:12},description:{fontSize:16,lineHeight:24,textAlign:'center',color:colors.secondary,maxWidth:360},cards:{flexDirection:'row',marginVertical:24,gap:8},card:{flex:1,height:105,backgroundColor:'#fff',borderRadius:16,padding:10,alignItems:'center',justifyContent:'space-around'},cardText:{textAlign:'center',fontSize:12,color:colors.navy},primary:{height:60,width:'100%',borderRadius:30,backgroundColor:colors.primary,flexDirection:'row',justifyContent:'center',alignItems:'center',gap:20},primaryText:{color:'#fff',fontWeight:'800',fontSize:18},link:{color:colors.primary,fontWeight:'700',fontSize:16,marginTop:18}});
