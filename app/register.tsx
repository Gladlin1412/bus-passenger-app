// app/register.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, ScrollView, Alert } from 'react-native';
import { supabase } from '../lib/supabase'; // your Supabase client

export default function RegisterScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  type Route = { id: string; name: string };
  type Stop = { id: number; stop_name: string; fare: number; route_id: string };

  const [routes, setRoutes] = useState<Route[]>([]);
  const [stops, setStops] = useState<Stop[]>([]);

  const [selectedRoute, setSelectedRoute] = useState<string>(''); // matches routes.id in DB
  const [stopId, setStopId] = useState<number | null>(null); // matches route_stops.id in DB

  const [roleType, setRoleType] = useState<'Student' | 'Faculty'>('Student');

  // Student fields
  const [usn, setUsn] = useState('');
  const [semester, setSemester] = useState('');
  const [course, setCourse] = useState('');

  // Faculty fields
  const [empId, setEmpId] = useState('');
  const [department, setDepartment] = useState('');

  // Payment
  const [paymentDone, setPaymentDone] = useState(false);

  useEffect(() => {
    fetchRoutes();
  }, []);

  async function fetchRoutes() {
    const { data, error } = await supabase.from('routes').select('*');
    if (error) {
      console.error(error);
    } else {
      setRoutes(data as Route[]);
    }
  }

  async function fetchStops(routeId: string) {
    const { data, error } = await supabase
      .from('route_stops')
      .select('*')
      .eq('route_id', routeId);
    if (error) {
      console.error(error);
    } else {
      setStops(data as Stop[]);
    }
  }

  function handlePayment() {
    Alert.alert('Payment', 'Simulated payment success in test mode.');
    setPaymentDone(true);
  }

  async function handleRegister() {
    if (!paymentDone) {
      Alert.alert('Error', 'Please complete payment first.');
      return;
    }

    // Example payload to insert into Supabase
    const payload = {
      full_name: fullName,
      email,
      phone,
      role: roleType,
      student_id: roleType === 'Student' ? usn : null,
      semester: roleType === 'Student' ? semester : null,
      course: roleType === 'Student' ? course : null,
      faculty_id: roleType === 'Faculty' ? empId : null,
      department: roleType === 'Faculty' ? department : null,
      route_id: selectedRoute,
      stop_id: stopId,
    };

    console.log('Submitting payload:', payload);
    Alert.alert('Registration', 'Form ready to submit to Supabase.');
  }

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text>Full Name</Text>
      <TextInput
        value={fullName}
        onChangeText={setFullName}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Phone</Text>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Password</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Passenger Type</Text>
      <View style={{ flexDirection: 'row', marginBottom: 10 }}>
        <Button title="Student" onPress={() => setRoleType('Student')} />
        <Button title="Faculty" onPress={() => setRoleType('Faculty')} />
      </View>

      {roleType === 'Student' && (
        <>
          <Text>USN</Text>
          <TextInput
            value={usn}
            onChangeText={setUsn}
            style={{ borderWidth: 1, marginBottom: 10 }}
          />

          <Text>Semester</Text>
          <TextInput
            value={semester}
            onChangeText={setSemester}
            style={{ borderWidth: 1, marginBottom: 10 }}
          />

          <Text>Course</Text>
          <TextInput
            value={course}
            onChangeText={setCourse}
            style={{ borderWidth: 1, marginBottom: 10 }}
          />
        </>
      )}

      {roleType === 'Faculty' && (
        <>
          <Text>Employee ID</Text>
          <TextInput
            value={empId}
            onChangeText={setEmpId}
            style={{ borderWidth: 1, marginBottom: 10 }}
          />

          <Text>Department</Text>
          <TextInput
            value={department}
            onChangeText={setDepartment}
            style={{ borderWidth: 1, marginBottom: 10 }}
          />
        </>
      )}

      <Text>Select Route</Text>
      {routes.map((r) => (
        <Button
          key={r.id}
          title={r.name}
          onPress={() => {
            setSelectedRoute(r.id);
            fetchStops(r.id);
          }}
        />
      ))}

      {stops.length > 0 && (
        <>
          <Text>Select Stop</Text>
          {stops.map((s) => (
            <Button
              key={s.id}
              title={s.stop_name}
              onPress={() => setStopId(s.id)}
            />
          ))}
        </>
      )}

      <View style={{ marginVertical: 20 }}>
        {!paymentDone && (
          <Button title="Pay with Stripe (Test Mode)" onPress={handlePayment} />
        )}
        <Button title="Register" onPress={handleRegister} disabled={!paymentDone} />
      </View>
    </ScrollView>
  );
}
