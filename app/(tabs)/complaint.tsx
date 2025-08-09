// app/(tabs)/complaint.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert } from 'react-native';

export default function Complaint() {
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');

  const submitComplaint = () => {
    if (!subject.trim() || !details.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    // Later: Replace with Supabase DB call
    Alert.alert('Submitted', 'Your complaint has been submitted.');

    // Reset form
    setSubject('');
    setDetails('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Raise a Complaint</Text>

      <Text style={styles.label}>Subject</Text>
      <TextInput
        style={styles.input}
        placeholder="Eg: Bus delay"
        value={subject}
        onChangeText={setSubject}
      />

      <Text style={styles.label}>Details</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Describe your issue..."
        value={details}
        onChangeText={setDetails}
        multiline
        numberOfLines={4}
      />

      <Button title="Submit" onPress={submitComplaint} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    marginTop: 10,
    marginBottom: 4,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
});
