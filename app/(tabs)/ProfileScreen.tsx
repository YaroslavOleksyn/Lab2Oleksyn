import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from './AuthContext';

export const ProfileScreen = () => {
  const { token } = useAuth();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>
      <Text>Your Token: {token}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' }
});