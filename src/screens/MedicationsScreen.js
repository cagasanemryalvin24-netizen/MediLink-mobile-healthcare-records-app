import { useEffect, useState } from 'react';
import { Alert, BackHandler, KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import { useData } from '../context/DataContext';
import { AppButton, Field, ui } from '../components/ui';
import { COLORS } from '../utils/theme';

const EMPTY = { name: '', instructions: '', prescriber: '' };

export default function MedicationsScreen() {
  const { medications, addMedication, updateMedication, deleteMedication } = useData();
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!form) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setForm(null);
      return true;
    });
    return () => sub.remove();
  }, [form]);

  function openForm(item) {
    setError('');
    setForm(item);
  }

  function submit() {
    if (!form.name.trim() || !form.instructions.trim()) return setError('Enter a name and instructions.');
    if (form.id) updateMedication(form);
    else addMedication(form);
    setForm(null);
  }

  function confirmDelete(item) {
    Alert.alert('Delete medication?', item.name, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteMedication(item.id) },
    ]);
  }

  if (form) {
    const field = (key, placeholder) => (
      <Field placeholder={placeholder} value={form[key]} onChangeText={(v) => setForm({ ...form, [key]: v })} />
    );
    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <ScrollView contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
          <Text style={ui.heading}>{form.id ? 'Edit medication' : 'Add medication'}</Text>
          {field('name', 'Medication name')}
          {field('instructions', 'Instructions (as written on your record)')}
          {field('prescriber', 'Prescribed by')}
          {error ? <Text style={{ color: '#C62828' }}>{error}</Text> : null}
          <AppButton label="Save medication" onPress={submit} />
          <AppButton label="Cancel" color={COLORS.textSecondary} onPress={() => setForm(null)} />
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <ScrollView contentContainerStyle={ui.content}>
      <Text style={ui.heading}>Medications</Text>
      <AppButton label="Add medication" onPress={() => openForm(EMPTY)} />
      {medications.length === 0 && <Text style={ui.text}>No medications added.</Text>}
      {medications.map((m) => (
        <View key={m.id} style={ui.card}>
          <Text style={ui.cardTitle}>{m.name}</Text>
          <Text style={ui.text}>{m.instructions}</Text>
          <Text style={ui.text}>Prescribed by: {m.prescriber || 'Not given'}</Text>
          <AppButton label="Edit" onPress={() => openForm(m)} />
          <AppButton label="Delete" color="#C62828" onPress={() => confirmDelete(m)} />
        </View>
      ))}
    </ScrollView>
  );
}