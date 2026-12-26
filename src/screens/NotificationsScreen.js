import { ScrollView, Text } from 'react-native';
import { useData } from '../context/DataContext';
import { AppButton, Card, ui } from '../components/ui';

export default function NotificationsScreen() {
  const { notifications, settings, markRead, markAllRead } = useData();
  const shown = notifications.filter((n) => settings[n.type]);

  return (
    <ScrollView contentContainerStyle={ui.content}>
      <Text style={ui.heading}>Notifications</Text>
      <AppButton label="Mark all as read" onPress={markAllRead} />
      {shown.length === 0 && <Text style={ui.text}>No notifications.</Text>}
      {shown.map((n) => (
        <Card key={n.id} title={n.read ? 'Read' : '● New'} subtitle={n.text} onPress={() => markRead(n.id)} />
      ))}
    </ScrollView>
  );
}