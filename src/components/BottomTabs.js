import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';

const TABS = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'records', label: 'Records', icon: 'document-text' },
  { key: 'appointments', label: 'Appointments', icon: 'calendar' },
  { key: 'profile', label: 'Profile', icon: 'person' },
];

export default function BottomTabs({ current, onSelect }) {
  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const color = current === tab.key ? COLORS.primary : COLORS.textSecondary;
        return (
          <Pressable key={tab.key} style={styles.tab} onPress={() => onSelect(tab.key)}>
            <Ionicons name={tab.icon} size={22} color={color} />
            <Text style={{ color, fontSize: 12 }}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: COLORS.white, paddingVertical: 8, elevation: 8 },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
});