import { useState } from 'react';
import { Button } from 'react-native';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ onBack }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit() {
    if (!name.trim()) return setError('Enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email.');
    if (password.length < 6) return setError('Password needs at least 6 characters.');
    try {
      await register(name, email, password);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <AuthForm
      title="Create your account"
      error={error}
      buttonLabel="Create account"
      onSubmit={submit}
      fields={[
        { label: 'Name', value: name, onChangeText: setName },
        { label: 'Email', value: email, onChangeText: setEmail, keyboardType: 'email-address', autoCapitalize: 'none' },
        { label: 'Password', value: password, onChangeText: setPassword, secureTextEntry: true },
      ]}
    >
      <Button title="Back to login" onPress={onBack} />
    </AuthForm>
  );
}