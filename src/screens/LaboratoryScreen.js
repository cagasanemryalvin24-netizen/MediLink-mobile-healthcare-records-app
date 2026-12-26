import { useEffect, useState } from 'react';
import { BackHandler, ScrollView, Text, View } from 'react-native';
import { useData } from '../context/DataContext';
import { AppButton, Card, Field, ui } from '../components/ui';
import { COLORS } from '../utils/theme';

const CATEGORIES = ['All', 'Blood', 'Urine', 'Imaging'];

export default function LaboratoryScreen() {
  const { labs } = useData();
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    if (!selected) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setSelected(null);
      return true;
    });
    return () => sub.remove();
  }, [selected]);

  if (selected) {
    return (
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.heading}>{selected.title}</Text>
        <View style={ui.card}>
          <Text style={ui.text}>Date: {selected.date}</Text>
          <Text style={ui.text}>Laboratory: {selected.facility}</Text>
          <Text style={ui.text}>{selected.results}</Text>
        </View>
        <Text style={ui.text}>Fictional sample data. Not a medical interpretation.</Text>
        <AppButton label="Back to results" onPress={() => setSelected(null)} />
      </ScrollView>
    );
  }

  const shown = labs.filter(
    (l) =>
      (category === 'All' || l.category === category) &&
      l.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <ScrollView contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
      <Text style={ui.heading}>Laboratory Results</Text>
      <Field placeholder="Search results" value={query} onChangeText={setQuery} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {CATEGORIES.map((c) => (
          <AppButton
            key={c}
            label={c}
            color={c === category ? COLORS.teal : COLORS.textSecondary}
            onPress={() => setCategory(c)}
          />
        ))}
      </View>
      {shown.length === 0 && <Text style={ui.text}>No results found.</Text>}
      {shown.map((l) => (
        <Card key={l.id} title={l.title} subtitle={`${l.date} | ${l.category}`} onPress={() => setSelected(l)} />
      ))}
    </ScrollView>
  );
}