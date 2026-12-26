import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { byDate, formatDate, isUpcoming } from '../data/scheduleData';
import { COLORS } from '../utils/theme';

const QUICK = [
  { label: 'Medical Records', icon: 'document-text', screen: 'records' },
  { label: 'Laboratory Results', icon: 'flask', screen: 'labs' },
  { label: 'Medications', icon: 'medkit', screen: 'medications' },
  { label: 'Appointments', icon: 'calendar', screen: 'appointments' },
  { label: 'Medical Documents', icon: 'folder', screen: 'documents' },
];

const ICONS = { records: 'document-text', labs: 'flask', appointments: 'calendar' };

export default function DashboardScreen({ onNavigate }) {
  const { currentUser } = useAuth();
  const { appointments, notifications, settings } = useData();
  const next = appointments.filter(isUpcoming).sort(byDate)[0];
  const unread = notifications.filter((n) => !n.read && settings[n.type]).length;
  const activity = notifications.slice(0, 3);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable style={styles.avatar} onPress={() => onNavigate('profile')}>
          <Text style={styles.white}>{currentUser.name[0].toUpperCase()}</Text>
        </Pressable>
        <Text style={styles.greeting}>Good morning, {currentUser.name}!</Text>
        <Pressable hitSlop={12} onPress={() => onNavigate('notifications')}>
          <Ionicons name="notifications-outline" size={28} color={COLORS.navy} />
          {unread > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unread}</Text>
            </View>
          )}
        </Pressable>
      </View>

      <View style={styles.welcome}>
        <Text style={styles.welcomeText}>Your Health, One Place.</Text>
      </View>

      <View style={styles.grid}>
        {QUICK.map((item) => (
          <Pressable key={item.screen} style={[styles.card, styles.quick]} onPress={() => onNavigate(item.screen)}>
            <Ionicons name={item.icon} size={28} color={COLORS.teal} />
            <Text style={styles.text}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.heading}>Upcoming appointment</Text>
      <Pressable style={styles.card} onPress={() => onNavigate('appointments')}>
        {next ? (
          <>
            <Text style={styles.heading}>{next.provider}</Text>
            <Text style={styles.text}>{formatDate(next.date)}, {next.time.label}</Text>
          </>
        ) : (
          <Text style={styles.text}>No upcoming appointments.</Text>
        )}
      </Pressable>

      <Text style={styles.heading}>Recent activity</Text>
      {activity.length === 0 && <Text style={styles.text}>No recent activity.</Text>}
      {activity.map((item) => (
        <Pressable key={item.id} style={[styles.card, styles.row]} onPress={() => onNavigate(item.type)}>
          <Ionicons name={ICONS[item.type]} size={20} color={COLORS.primary} />
          <Text style={[styles.text, { flex: 1 }]}>{item.text}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.navy, alignItems: 'center', justifyContent: 'center' },
  white: { color: COLORS.white, fontWeight: 'bold', fontSize: 18 },
  greeting: { flex: 1, fontSize: 18, fontWeight: 'bold', color: COLORS.navy },
  badge: { position: 'absolute', top: -4, right: -4, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: '#C62828', alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: COLORS.white, fontSize: 11, fontWeight: 'bold' },
  welcome: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 24 },
  welcomeText: { color: COLORS.white, fontSize: 22, fontWeight: 'bold' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  card: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, gap: 4, elevation: 2 },
  quick: { width: '48%', gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  heading: { fontSize: 16, fontWeight: 'bold', color: COLORS.navy },
  text: { color: COLORS.text },
});