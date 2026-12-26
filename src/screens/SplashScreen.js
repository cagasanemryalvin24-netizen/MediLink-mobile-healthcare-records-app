import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../utils/theme';

export default function SplashScreen() {
  return (
    <View style={styles.screen}>
      <Image source={require('../../assets/splash.png')} style={styles.logo} />
      <Text style={styles.name}>MediLink</Text>
      <Text style={styles.tagline}>Your Healthcare Information, Organized.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: COLORS.primary,
  },
  logo: { width: 200, height: 200 },
  name: { fontSize: 36, fontWeight: 'bold', color: COLORS.white },
  tagline: { fontSize: 15, color: COLORS.white, marginTop: 8, textAlign: 'center' },
});