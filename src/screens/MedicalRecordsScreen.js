import { useEffect, useState } from 'react';
import { Alert, BackHandler, KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import { useData } from '../context/DataContext';
import { AppButton, Card, Field, ui } from '../components/ui';
import { COLORS } from '../utils/theme';

const EMPTY = { title: '', date: '', doctor: '', facility: '', notes: '' };

export default function MedicalRecordsScreen() {
  const { records, addRecord, updateRecord, deleteRecord } = useData();
  const [mode, setMode] = useState('list');
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (mode === 'list') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setMode('list');
      return true;
    });
    return () => sub.remove();
  }, [mode]);

  function openForm(record) {
    setForm(record || EMPTY);
    setError('');
    setMode('form');
  }

  function submit() {
    if (!form.title.trim() || !form.doctor.trim()) return setError('Enter a title and doctor.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) return setError('Use the date format YYYY-MM-DD.');
    if (form.id) updateRecord(form);
    else addRecord(form);
    setMode('list');
  }

  function confirmDelete() {
    Alert.alert('Delete record?', selected.title, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteRecord(selected.id);
          setMode('list');
        },
      },
    ]);
  }

  const field = (key, placeholder) => (
    <Field
      placeholder={placeholder}
      value={form[key]}
      onChangeText={(value) => setForm({ ...form, [key]: value })}
    />
  );

  if (mode === 'form') {
    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <ScrollView contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
          <Text style={ui.heading}>{form.id ? 'Edit record' : 'Add record'}</Text>
          {field('title', 'Title')}
          {field('date', 'Date (YYYY-MM-DD)')}
          {field('doctor', 'Doctor')}
          {field('facility', 'Clinic or hospital')}
          {field('notes', 'Notes')}
          {error ? <Text style={{ color: '#C62828' }}>{error}</Text> : null}
          <AppButton label="Save record" onPress={submit} />
          <AppButton label="Cancel" color={COLORS.textSecondary} onPress={() => setMode('list')} />
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  if (mode === 'view') {
    return (
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.heading}>{selected.title}</Text>
        <View style={ui.card}>
          <Text style={ui.text}>Date: {selected.date}</Text>
          <Text style={ui.text}>Doctor: {selected.doctor}</Text>
          <Text style={ui.text}>Facility: {selected.facility || 'Not given'}</Text>
          <Text style={ui.text}>Notes: {selected.notes || 'None'}</Text>
        </View>
        <AppButton label="Edit record" onPress={() => openForm(selected)} />
        <AppButton label="Delete record" color="#C62828" onPress={confirmDelete} />
        <AppButton label="Back to records" color={COLORS.textSecondary} onPress={() => setMode('list')} />
      </ScrollView>
    );
  }

  const shown = records.filter((r) =>
    `${r.title} ${r.doctor} ${r.facility}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <ScrollView contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
      <Text style={ui.heading}>Medical Records</Text>
      <Field placeholder="Search records" value={query} onChangeText={setQuery} />
      <AppButton label="Add record" onPress={() => openForm()} />
      {shown.length === 0 && <Text style={ui.text}>No records found.</Text>}
      {shown.map((r) => (
        <Card
          key={r.id}
          title={r.title}
          subtitle={`${r.date} | ${r.doctor}`}
          onPress={() => {
            setSelected(r);
            setMode('view');
          }}
        />
      ))}
    </ScrollView>
  );
}