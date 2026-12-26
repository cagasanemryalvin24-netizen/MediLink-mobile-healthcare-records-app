import { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { useData } from '../context/DataContext';
import { AppButton, Card, Field, ui } from '../components/ui';
import { COLORS } from '../utils/theme';

const TYPES = ['Prescription', 'Certificate', 'Referral', 'Other'];

function TypeButtons({ options, selected, onSelect }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {options.map((t) => (
        <AppButton key={t} label={t} color={t === selected ? COLORS.teal : COLORS.textSecondary} onPress={() => onSelect(t)} />
      ))}
    </View>
  );
}

export default function DocumentsScreen() {
  const { documents, addDocument, deleteDocument } = useData();
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState(null);
  const [selected, setSelected] = useState(null);

  function submit() {
    if (!form.title.trim()) return Alert.alert('Missing title', 'Enter a document title.');
    addDocument({ ...form, date: new Date().toDateString() });
    setForm(null);
  }

  function confirmDelete() {
    Alert.alert('Delete document?', selected.title, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteDocument(selected.id);
          setSelected(null);
        },
      },
    ]);
  }

  if (form) {
    return (
      <ScrollView contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
        <Text style={ui.heading}>Add document</Text>
        <Field placeholder="Title" value={form.title} onChangeText={(title) => setForm({ ...form, title })} />
        <TypeButtons options={TYPES} selected={form.type} onSelect={(type) => setForm({ ...form, type })} />
        <Field placeholder="Notes" value={form.notes} onChangeText={(notes) => setForm({ ...form, notes })} />
        <AppButton label="Save document" onPress={submit} />
        <AppButton label="Cancel" color={COLORS.navy} onPress={() => setForm(null)} />
      </ScrollView>
    );
  }

  if (selected) {
    return (
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.heading}>{selected.title}</Text>
        <View style={ui.card}>
          <Text style={ui.text}>Type: {selected.type}</Text>
          <Text style={ui.text}>Date: {selected.date}</Text>
          <Text style={ui.text}>Notes: {selected.notes || 'None'}</Text>
        </View>
        <AppButton label="Delete document" color="#C62828" onPress={confirmDelete} />
        <AppButton label="Back to documents" color={COLORS.navy} onPress={() => setSelected(null)} />
      </ScrollView>
    );
  }

  const shown = documents.filter((d) => filter === 'All' || d.type === filter);

  return (
    <ScrollView contentContainerStyle={ui.content}>
      <Text style={ui.heading}>Medical Documents</Text>
      <AppButton label="Add document" onPress={() => setForm({ title: '', type: 'Other', notes: '' })} />
      <TypeButtons options={['All', ...TYPES]} selected={filter} onSelect={setFilter} />
      {shown.length === 0 && <Text style={ui.text}>No documents found.</Text>}
      {shown.map((d) => (
        <Card key={d.id} title={d.title} subtitle={`${d.type} | ${d.date}`} onPress={() => setSelected(d)} />
      ))}
    </ScrollView>
  );
}