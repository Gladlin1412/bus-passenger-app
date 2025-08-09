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
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        // ✅ User is logged in — go to main app
        router.replace('/(tabs)/livemap');
      } else {
        // 🚫 Not logged in — go to login
        router.replace('/login');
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
