// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="livemap" options={{ title: 'Live Location' }} />
      <Tabs.Screen name="virtualpass" options={{ title: 'Bus Pass' }} />
      <Tabs.Screen name="announcements" options={{ title: 'Announcements' }} />
      <Tabs.Screen name="complaint" options={{ title: 'Complaint' }} />
      <Tabs.Screen name="comms" options={{ title: 'Communication' }} />
      <Tabs.Screen name="info" options={{ title: 'Info' }} />
      <Tabs.Screen name="payment" options={{ title: 'Payment' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
