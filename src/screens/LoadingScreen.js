import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../utils/theme';

export default function LoadingScreen() {
  return (
    <View style={styles.screen}>
      <Image source={require('../../assets/icon.png')} style={styles.logo} />
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.message}>Preparing your healthcare information...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    padding: 24,
    backgroundColor: COLORS.background,
  },
  logo: { width: 110, height: 110, borderRadius: 26 },
  message: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center' },
});