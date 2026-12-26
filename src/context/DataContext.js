import { createContext, useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SAMPLE_LABS, SAMPLE_RECORDS } from '../data/recordsData';
import { SAMPLE_APPOINTMENTS, SAMPLE_MEDICATIONS, formatDate } from '../data/scheduleData';

const DEFAULTS = {
  records: SAMPLE_RECORDS,
  medications: SAMPLE_MEDICATIONS,
  appointments: SAMPLE_APPOINTMENTS,
  documents: [
    { id: '1', title: 'Vaccination card', type: 'Certificate', date: '2026-05-10', notes: 'Sample document.' },
    { id: '2', title: 'Sample prescription', type: 'Prescription', date: '2026-09-12', notes: 'Sample document.' },
  ],
  notifications: [
    { id: '1', type: 'labs', text: 'New laboratory result available: Complete Blood Count', read: false },
    { id: '2', type: 'appointments', text: 'Appointment reminder: January 28, 2027', read: false },
  ],
  settings: { appointments: true, labs: true, records: true },
};

const DataContext = createContext(null);
const newId = () => Date.now().toString();

export function DataProvider({ children }) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  async function load() {
    try {
      setFailed(false);
      const entries = await Promise.all(
        Object.keys(DEFAULTS).map(async (key) => {
          const saved = await AsyncStorage.getItem(`medilink:${key}`);
          return [key, saved ? JSON.parse(saved) : DEFAULTS[key]];
        })
      );
      setData(Object.fromEntries(entries));
    } catch {
      setFailed(true);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function save(changes) {
    setData((previous) => ({ ...previous, ...changes }));
    Promise.all(
      Object.entries(changes).map(([key, value]) =>
        AsyncStorage.setItem(`medilink:${key}`, JSON.stringify(value))
      )
    ).catch(() => Alert.alert('Not saved', 'Your change could not be saved on this phone.'));
  }

  const notify = (type, text) => [{ id: newId(), type, text, read: false }, ...data.notifications];
  const added = (key, item) => [{ ...item, id: newId() }, ...data[key]];
  const updated = (key, item) => data[key].map((x) => (x.id === item.id ? item : x));
  const removed = (key, id) => data[key].filter((x) => x.id !== id);

  if (failed || !data) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        {failed ? (
          <>
            <Text>Could not load your data.</Text>
            <Button title="Try again" onPress={load} />
          </>
        ) : (
          <ActivityIndicator size="large" />
        )}
      </View>
    );
  }

  const value = {
    ...data,
    labs: SAMPLE_LABS,
    addRecord: (item) =>
      save({ records: added('records', item), notifications: notify('records', `Medical record added: ${item.title}`) }),
    updateRecord: (item) =>
      save({ records: updated('records', item), notifications: notify('records', `Medical record updated: ${item.title}`) }),
    deleteRecord: (id) => save({ records: removed('records', id) }),
    addMedication: (item) => save({ medications: added('medications', item) }),
    updateMedication: (item) => save({ medications: updated('medications', item) }),
    deleteMedication: (id) => save({ medications: removed('medications', id) }),
    bookAppointment: (item) =>
      save({
        appointments: added('appointments', { ...item, status: 'Booked' }),
        notifications: notify('appointments', `Appointment reminder: ${formatDate(item.date)}, ${item.time.label}`),
      }),
    cancelAppointment: (item) =>
      save({
        appointments: updated('appointments', { ...item, status: 'Cancelled' }),
        notifications: notify('appointments', `Appointment cancelled: ${formatDate(item.date)}`),
      }),
    addDocument: (item) => save({ documents: added('documents', item) }),
    deleteDocument: (id) => save({ documents: removed('documents', id) }),
    markRead: (id) =>
      save({ notifications: data.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) }),
    markAllRead: () => save({ notifications: data.notifications.map((n) => ({ ...n, read: true })) }),
    toggleSetting: (key) => save({ settings: { ...data.settings, [key]: !data.settings[key] } }),
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);