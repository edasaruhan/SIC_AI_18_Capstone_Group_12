import { Text, View } from 'react-native';
import { colors } from '@/theme/colors';

export function UnhookLogo({ compact = false }: { compact?: boolean }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: compact ? 24 : 32, fontWeight: '900', letterSpacing: 1 }}>
        <Text style={{ color: colors.orange }}>UN</Text>
        <Text style={{ color: colors.navy }}>HOOK</Text>
      </Text>
      {!compact && <Text style={{ marginTop: 7, color: colors.secondary, letterSpacing: 3, fontSize: 11, fontWeight: '700' }}>AI-DRIVEN DIGITAL WELLNESS</Text>}
    </View>
  );
}
