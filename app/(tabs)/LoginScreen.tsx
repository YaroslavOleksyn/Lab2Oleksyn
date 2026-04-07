import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useAuth } from './AuthContext';
import { loginRequest } from './api';

export const LoginScreen = () => {
  const [email, setEmail] = useState('eve.holt@reqres.in'); // Тестовий email
  const [password, setPassword] = useState('cityslicka');
  const { signIn } = useAuth();

  const handleLogin = async () => {
    try {
      const token = await loginRequest(email, password);
      await signIn(token);
    } catch (error: any) {
      Alert.alert('Помилка', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderBottomWidth: 1, marginBottom: 20, padding: 8 }
});