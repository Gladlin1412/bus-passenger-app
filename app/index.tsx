// app/index.tsx
import { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';

export default function Index() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkUserSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session?.user?.id) {
        // No session → go to login
        router.replace('/login');
        return;
      }

      // Check registration
      const { data: existingUser } = await supabase
        .from('app_users')
        .select('id')
        .eq('id', session.user.id)
        .maybeSingle();

      if (!existingUser) {
        router.replace('/register'); // Not registered yet
      } else {
        router.replace('/(tabs)/livemap'); // Registered → dashboard
      }
    };

    checkUserSession().finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#2e78b7" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
  },
});
