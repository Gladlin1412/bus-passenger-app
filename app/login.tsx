// app/login.tsx
import { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text, Pressable } from 'react-native';
import { supabase } from '@/lib/supabase';
import { router } from 'expo-router';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      Alert.alert('Login Failed', error.message);
      return;
    }

    const userId = data.user?.id;
    const userEmail = data.user?.email;

    if (userId && userEmail) {
      // Check if user exists in app_users
      const { data: existingUser } = await supabase
        .from('app_users')
        .select('id')
        .eq('id', userId)
        .single();

      if (!existingUser) {
        // Insert the user if not found
        await supabase.from('app_users').insert([
          {
            id: userId,
            full_name: 'New User',
            email: userEmail,
            role: 'Passenger',
          },
        ]);
      }

      router.replace('/(tabs)/livemap');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      <Button title="Login" onPress={handleLogin} />
      <Pressable onPress={() => router.replace('/signup')}>
        <Text style={styles.link}>Don't have an account? Sign Up</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  input: {
    borderBottomWidth: 1,
    marginBottom: 16,
    fontSize: 16,
    paddingVertical: 8,
  },
  link: {
    marginTop: 16,
    color: 'blue',
    textAlign: 'center',
  },
});
