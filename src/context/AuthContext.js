import { createContext, useContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const DEMO_USER = { name: 'Alex', email: 'alex@medilink.demo', password: 'demo123' };

const AuthContext = createContext(null);

export function AuthProvider({ initialUsers, initialUser, children }) {
  const [users, setUsers] = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(initialUser);

  async function startSession(user) {
    const saved = await AsyncStorage.getItem(`medilink:profile:${user.email}`);
    const session = {
      name: user.name,
      email: user.email,
      phone: '',
      ...(saved ? JSON.parse(saved) : {}),
    };
    await AsyncStorage.setItem('medilink:session', JSON.stringify(session));
    setCurrentUser(session);
  }

  async function login(email, password) {
    const clean = email.trim().toLowerCase();
    const user = [DEMO_USER, ...users].find((u) => u.email === clean && u.password === password);
    if (!user) throw new Error('Incorrect email or password.');
    await startSession(user);
  }

  async function register(name, email, password) {
    const clean = email.trim().toLowerCase();
    if ([DEMO_USER, ...users].some((u) => u.email === clean)) {
      throw new Error('That email already has an account.');
    }
    const user = { name: name.trim(), email: clean, password };
    const updated = [...users, user];
    await AsyncStorage.setItem('medilink:users', JSON.stringify(updated));
    setUsers(updated);
    await startSession(user);
  }

  async function updateProfile(name, phone) {
    const session = { ...currentUser, name, phone };
    await AsyncStorage.setItem(`medilink:profile:${currentUser.email}`, JSON.stringify({ name, phone }));
    await AsyncStorage.setItem('medilink:session', JSON.stringify(session));
    setCurrentUser(session);
  }

  async function logout() {
    await AsyncStorage.removeItem('medilink:session');
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);