// app/(tabs)/info.tsx
import { View, Text, StyleSheet } from 'react-native';

export default function Info() {
  return (
    <View className="flex-1 items-center justify-center bg-blue-200">
      <Text className="text-xl text-accent">Route 101</Text>
      <Text className="text-xl text-blue-700">Stops: Main Campus → Library → City Square</Text>
      <Text className="text-xl text-blue-700">Bus Timing: 7:00 AM to 8:00 PM</Text>
      <Text className="text-xl text-blue-700">Support: +91-9876543210</Text>
    </View>
  );
}


