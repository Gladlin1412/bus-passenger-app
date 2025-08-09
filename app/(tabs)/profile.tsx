// app/(tabs)/profile.tsx
import { View, Text, StyleSheet, Button, ActivityIndicator } from 'react-native';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';

export default function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace('/login');
        return;
      }

      const { data, error } = await supabase
        .from('app_users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        console.error(error.message);
      } else {
        setProfile(data);
      }
      setLoading(false);
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace('/login');
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.center}>
        <Text>No profile data found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.item}>Name: {profile.full_name}</Text>
      <Text style={styles.item}>Email: {profile.email}</Text>
      <Text style={styles.item}>
        Dept: {profile.department || 'N/A'}, {profile.semester || 'N/A'}
      </Text>
      <Text style={styles.item}>Role: {profile.role}</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  item: { fontSize: 16, marginBottom: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
