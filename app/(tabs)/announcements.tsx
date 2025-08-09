// app/(tabs)/announcements.tsx
import { View, Text, FlatList, StyleSheet } from 'react-native';

const announcements = [
  { id: '1', title: 'Bus delayed today due to rain.' },
  { id: '2', title: 'Maintenance scheduled on Aug 2.' },
];

export default function Announcements() {
  return (
    <FlatList
      data={announcements}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.text}>{item.title}</Text>
        </View>
      )}
      contentContainerStyle={{ padding: 20 }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#e8e8e8',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  text: { fontSize: 16 },
});
