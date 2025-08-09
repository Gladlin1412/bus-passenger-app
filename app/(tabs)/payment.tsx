// app/(tabs)/payment.tsx
import { View, Text, StyleSheet } from 'react-native';

const transactions = [
  { id: '1', month: 'June 2024', amount: '₹200', status: 'Paid' },
  { id: '2', month: 'July 2024', amount: '₹200', status: 'Paid' },
];

export default function Payment() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payment History</Text>
      {transactions.map((txn) => (
        <View key={txn.id} style={styles.row}>
          <Text style={styles.text}>{txn.month}</Text>
          <Text style={styles.text}>{txn.amount} - {txn.status}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  text: { fontSize: 16 },
});
