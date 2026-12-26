import AsyncStorage from '@react-native-async-storage/async-storage';

export async function initializeApp() {
  const users = await AsyncStorage.getItem('medilink:users');
  const session = await AsyncStorage.getItem('medilink:session');
  return {
    users: users ? JSON.parse(users) : [],
    user: session ? JSON.parse(session) : null,
  };
}