// app/(tabs)/comms.tsx
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function Communication() {
  const [message, setMessage] = useState('');

  const send = () => {
    alert('Message sent!');
    setMessage('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Type your message to the admin..."
        value={message}
        onChangeText={setMessage}
        multiline
        numberOfLines={4}
        style={styles.input}
      />
      <Button title="Send" onPress={send} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    textAlignVertical: 'top',
  },
});
