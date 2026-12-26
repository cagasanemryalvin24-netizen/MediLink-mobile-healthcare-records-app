import { useState } from 'react';
import { Button } from 'react-native';
import AuthForm from '../components/AuthForm';
import { DEMO_USER, useAuth } from '../context/AuthContext';

export default function LoginScreen({ onCreateAccount }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(mail, pass) {
    if (!mail.trim() || !pass) return setError('Enter your email and password.');
    try {
      await login(mail, pass);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <AuthForm
      title="Log in to MediLink"
      error={error}
      buttonLabel="Log in"
      onSubmit={() => submit(email, password)}
      fields={[
        { label: 'Email', value: email, onChangeText: setEmail, keyboardType: 'email-address', autoCapitalize: 'none' },
        { label: 'Password', value: password, onChangeText: setPassword, secureTextEntry: true },
      ]}
    >
      <Button title="Use demo account" onPress={() => submit(DEMO_USER.email, DEMO_USER.password)} />
      <Button title="Create account" onPress={onCreateAccount} />
    </AuthForm>
  );
}