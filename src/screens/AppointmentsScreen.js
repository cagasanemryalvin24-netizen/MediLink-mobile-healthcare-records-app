import { useEffect, useState } from 'react';
import { Alert, BackHandler, ScrollView, Text, View } from 'react-native';
import { useData } from '../context/DataContext';
import { AppButton, ui } from '../components/ui';
import { byDate, formatDate, isUpcoming, nextDays, PROVIDERS, TIMES } from '../data/scheduleData';
import { COLORS } from '../utils/theme';

function Choices({ title, options, selected, onSelect, label = (x) => x }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={ui.cardTitle}>{title}</Text>
      {options.map((option) => (
        <AppButton
          key={label(option)}
          label={label(option)}
          color={selected && label(selected) === label(option) ? COLORS.teal : COLORS.textSecondary}
          onPress={() => onSelect(option)}
        />
      ))}
    </View>
  );
}

export default function AppointmentsScreen() {
  const { appointments, bookAppointment, cancelAppointment } = useData();
  const [booking, setBooking] = useState(false);
  const [showPast, setShowPast] = useState(false);
  const [provider, setProvider] = useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);

  useEffect(() => {
    if (!booking) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setBooking(false);
      return true;
    });
    return () => sub.remove();
  }, [booking]);

  function startBooking() {
    setProvider(null);
    setDate(null);
    setTime(null);
    setBooking(true);
  }

  function confirm() {
    if (!provider || !date || !time) return Alert.alert('Incomplete', 'Select a provider, date and time.');
    const taken = appointments.some((a) => isUpcoming(a) && a.date === date && a.time.hour === time.hour);
    if (taken) return Alert.alert('Time taken', 'You already have an appointment at that time.');
    bookAppointment({ provider, date, time });
    setBooking(false);
    setShowPast(false);
    Alert.alert(
      'Demo booking confirmed',
      `${provider}\n${formatDate(date)}, ${time.label}\n\nSimulated only. No clinic was contacted.`
    );
  }

  function confirmCancel(item) {
    Alert.alert('Cancel appointment?', `${item.provider}\n${formatDate(item.date)}`, [
      { text: 'Keep', style: 'cancel' },
      { text: 'Cancel appointment', style: 'destructive', onPress: () => cancelAppointment(item) },
    ]);
  }

  if (booking) {
    return (
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.heading}>Book demo appointment</Text>
        <Choices title="Provider" options={PROVIDERS} selected={provider} onSelect={setProvider} />
        <Choices title="Date" options={nextDays()} selected={date} onSelect={setDate} label={formatDate} />
        <Choices title="Time" options={TIMES} selected={time} onSelect={setTime} label={(t) => t.label} />
        <AppButton label="Confirm booking" onPress={confirm} />
        <AppButton label="Back" color={COLORS.navy} onPress={() => setBooking(false)} />
      </ScrollView>
    );
  }

  const shown = appointments.filter((a) => isUpcoming(a) !== showPast).sort(byDate);
  if (showPast) shown.reverse();

  return (
    <ScrollView contentContainerStyle={ui.content}>
      <Text style={ui.heading}>Appointments</Text>
      <Text style={ui.text}>Locally simulated. These are not real clinic bookings.</Text>
      <AppButton label="Book appointment" onPress={startBooking} />
      <AppButton
        label={showPast ? 'Show upcoming' : 'Show past and cancelled'}
        color={COLORS.navy}
        onPress={() => setShowPast(!showPast)}
      />
      {shown.length === 0 && <Text style={ui.text}>No appointments here.</Text>}
      {shown.map((a) => (
        <View key={a.id} style={ui.card}>
          <Text style={ui.cardTitle}>{a.provider}</Text>
          <Text style={ui.text}>{formatDate(a.date)}, {a.time.label}</Text>
          <Text style={ui.text}>{a.status === 'Cancelled' ? 'Cancelled' : showPast ? 'Past' : 'Upcoming'}</Text>
          {!showPast && <AppButton label="Cancel" color="#C62828" onPress={() => confirmCancel(a)} />}
        </View>
      ))}
    </ScrollView>
  );
}