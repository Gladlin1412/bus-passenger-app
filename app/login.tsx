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
    if (!userId) return;

    // Check if user exists in app_users
    const { data: existingUser, error: fetchError } = await supabase
      .from('app_users')
      .select('id')
      .eq('id', userId)
      .maybeSingle();

    if (fetchError) {
      Alert.alert('Error', fetchError.message);
      return;
    }

    if (!existingUser) {
      // Not registered — send to register page
      router.replace('/register');
    } else {
      // Registered — go to main app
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
      <Pressable onPress={() => router.replace('./register')}>
        <Text style={styles.link}>Don't have an account? Register</Text>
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
