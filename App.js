import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as NativeSplash from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import LoadingScreen from './src/screens/LoadingScreen';
import RootNavigator from './src/navigation/RootNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { initializeApp } from './src/services/initApp';

NativeSplash.preventAutoHideAsync();

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function App() {
  const [stage, setStage] = useState('splash');
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    NativeSplash.hideAsync();
    const timer = setTimeout(() => setStage('loading'), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (stage !== 'loading') return;
    Promise.all([initializeApp(), wait(1200)])
      .then(([data]) => {
        setSaved(data);
        setStage('ready');
      })
      .catch(() => setStage('error'));
  }, [stage]);

  if (stage === 'splash') {
    return (
      <>
        <StatusBar style="light" />
        <SplashScreen />
      </>
    );
  }

  if (stage === 'loading') return <LoadingScreen />;

  if (stage === 'error') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        <Text>Could not load your data.</Text>
        <Button title="Try again" onPress={() => setStage('loading')} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AuthProvider initialUsers={saved.users} initialUser={saved.user}>
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}