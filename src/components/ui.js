import { Pressable, StyleSheet, Text, TextInput } from 'react-native';
import { COLORS } from '../utils/theme';

export function Card({ title, subtitle, onPress }) {
  return (
    <Pressable style={ui.card} onPress={onPress}>
      <Text style={ui.cardTitle}>{title}</Text>
      <Text style={ui.text}>{subtitle}</Text>
    </Pressable>
  );
}

export function AppButton({ label, onPress, color = COLORS.primary }) {
  return (
    <Pressable style={[ui.button, { backgroundColor: color }]} onPress={onPress}>
      <Text style={ui.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function Field(props) {
  return <TextInput style={ui.input} placeholderTextColor={COLORS.textSecondary} {...props} />;
}

export const ui = StyleSheet.create({
  content: { padding: 20, gap: 12 },
  heading: { fontSize: 24, fontWeight: 'bold', color: COLORS.navy },
  card: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, gap: 4, elevation: 2 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.navy },
  text: { color: COLORS.text },
  input: { backgroundColor: COLORS.white, borderRadius: 12, padding: 14, color: COLORS.text },
  button: { borderRadius: 12, padding: 14, alignItems: 'center' },
  buttonText: { color: COLORS.white, fontWeight: 'bold' },
});