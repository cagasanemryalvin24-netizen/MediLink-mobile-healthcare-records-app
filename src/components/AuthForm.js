import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../utils/theme';

export default function AuthForm({ title, fields, error, buttonLabel, onSubmit, children }) {
  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>{title}</Text>
          {fields.map(({ label, ...props }) => (
            <TextInput
              key={label}
              placeholder={label}
              placeholderTextColor={COLORS.textSecondary}
              style={styles.input}
              {...props}
            />
          ))}
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Pressable style={styles.button} onPress={onSubmit}>
            <Text style={styles.buttonText}>{buttonLabel}</Text>
          </Pressable>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 14 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.navy },
  input: { backgroundColor: COLORS.white, borderRadius: 12, padding: 14, color: COLORS.text },
  error: { color: '#C62828' },
  button: { backgroundColor: COLORS.primary, borderRadius: 12, padding: 15, alignItems: 'center' },
  buttonText: { color: COLORS.white, fontWeight: 'bold', fontSize: 16 },
});