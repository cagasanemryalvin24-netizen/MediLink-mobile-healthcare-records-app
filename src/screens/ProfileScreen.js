import { useState } from 'react';
import { Alert, ScrollView, Switch, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { AppButton, Field, ui } from '../components/ui';
import { COLORS } from '../utils/theme';

const INFO = {
  'Privacy information': 'MediLink is an academic prototype. Data stays unencrypted on this phone and is not sent to any server. Use fictional information only.',
  'Help and support': 'Tap a card to open a feature. Use the bottom bar to move between screens. For project questions, contact the developer.',
};

const SETTINGS = [
  ['appointments', 'Appointment reminders'],
  ['labs', 'Laboratory results'],
  ['records', 'Medical record updates'],
];

export default function ProfileScreen() {
  const { currentUser, logout, updateProfile } = useAuth();
  const { settings, toggleSetting } = useData();
  const [form, setForm] = useState(null);
  const [info, setInfo] = useState(null);

  async function save() {
    if (!form.name.trim()) return Alert.alert('Missing name', 'Enter your name.');
    try {
      await updateProfile(form.name.trim(), form.phone.trim());
      setForm(null);
    } catch {
      Alert.alert('Not saved', 'Please try again.');
    }
  }

  if (form) {
    return (
      <ScrollView contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
        <Text style={ui.heading}>Edit profile</Text>
        <Field placeholder="Name" value={form.name} onChangeText={(name) => setForm({ ...form, name })} />
        <Field placeholder="Phone (fictional)" keyboardType="phone-pad" value={form.phone} onChangeText={(phone) => setForm({ ...form, phone })} />
        <AppButton label="Save profile" onPress={save} />
        <AppButton label="Cancel" color={COLORS.navy} onPress={() => setForm(null)} />
      </ScrollView>
    );
  }

  if (info) {
    return (
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.heading}>{info}</Text>
        <Text style={ui.text}>{INFO[info]}</Text>
        <AppButton label="Back to profile" onPress={() => setInfo(null)} />
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={ui.content}>
      <Text style={ui.heading}>{currentUser.name}</Text>
      <Text style={ui.text}>{currentUser.email}</Text>
      <Text style={ui.text}>Phone: {currentUser.phone || 'Not given'}</Text>
      <AppButton label="Edit profile" onPress={() => setForm({ name: currentUser.name, phone: currentUser.phone || '' })} />

      <Text style={ui.cardTitle}>Notification settings</Text>
      {SETTINGS.map(([key, label]) => (
        <View key={key} style={[ui.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
          <Text style={ui.text}>{label}</Text>
          <Switch value={settings[key]} onValueChange={() => toggleSetting(key)} />
        </View>
      ))}

      {Object.keys(INFO).map((title) => (
        <AppButton key={title} label={title} color={COLORS.teal} onPress={() => setInfo(title)} />
      ))}
      <AppButton label="Log out" color="#C62828" onPress={logout} />
    </ScrollView>
  );
}