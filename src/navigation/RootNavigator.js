import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import DashboardScreen from '../screens/DashboardScreen';
import MedicalRecordsScreen from '../screens/MedicalRecordsScreen';
import LaboratoryScreen from '../screens/LaboratoryScreen';
import MedicationsScreen from '../screens/MedicationsScreen';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import DocumentsScreen from '../screens/DocumentsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import BottomTabs from '../components/BottomTabs';
import { useAuth } from '../context/AuthContext';
import { DataProvider } from '../context/DataContext';
import { COLORS } from '../utils/theme';

const SCREENS = {
  records: MedicalRecordsScreen,
  labs: LaboratoryScreen,
  medications: MedicationsScreen,
  appointments: AppointmentsScreen,
  documents: DocumentsScreen,
  notifications: NotificationsScreen,
  profile: ProfileScreen,
};

function AuthScreens() {
  const [registering, setRegistering] = useState(false);
  return registering
    ? <RegisterScreen onBack={() => setRegistering(false)} />
    : <LoginScreen onCreateAccount={() => setRegistering(true)} />;
}

function MainScreens() {
  const [screen, setScreen] = useState('home');

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'home') return false;
      setScreen('home');
      return true;
    });
    return () => sub.remove();
  }, [screen]);

  const Current = SCREENS[screen];

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.screen}>
        {Current ? <Current /> : <DashboardScreen onNavigate={setScreen} />}
      </View>
      <BottomTabs current={screen} onSelect={setScreen} />
    </SafeAreaView>
  );
}

export default function RootNavigator() {
  const { currentUser } = useAuth();
  if (!currentUser) return <AuthScreens />;
  return (
    <DataProvider>
      <MainScreens />
    </DataProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
});