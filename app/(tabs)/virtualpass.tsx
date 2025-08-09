import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { supabase } from '@/lib/supabase';

export default function VirtualPass() {
  const [pass, setPass] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPass = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from('bus_pass')
        .select('*')
        .limit(1)
        .maybeSingle();

      console.log('Supabase response:', { data, error });

      if (error) {
        setError('Could not fetch pass.');
      } else if (!data) {
        setError('No pass found.');
      } else {
        setPass(data);
      }

      setLoading(false);
    };

    fetchPass();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text>Loading pass...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Digital Bus Pass</Text>
      <View style={styles.passCard}>
        <Text style={styles.item}>Name: {pass.name}</Text>
        <Text style={styles.item}>Student ID: {pass.student_id}</Text>
        <Text style={styles.item}>Course: {pass.course}</Text>
        <Text style={styles.item}>Semester: {pass.semester}</Text>
        <Text style={styles.item}>Valid: {pass.valid_from} – {pass.valid_until}</Text>
        <Text style={styles.item}>Bus: {pass.vehicle} / Seat: {pass.seat_number}</Text>
        <Text style={styles.item}>Route: {pass.route}</Text>
        <Text style={styles.item}>Stop: {pass.passenger_stop}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  passCard: {
    backgroundColor: '#f2f2f2',
    padding: 20,
    borderRadius: 10,
    elevation: 2,
  },
  item: { fontSize: 16, marginBottom: 8 },
  error: { fontSize: 18, color: 'red' },
});
