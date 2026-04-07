import React from 'react';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button, View, Text, TextInput, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuth } from './AuthContext';
import { loginRequest } from './api';

const Stack = createNativeStackNavigator();

const LoginScreen = () => {
  const [email, setEmail] = React.useState('eve.holt@reqres.in');
  const [password, setPassword] = React.useState('cityslicka');
  const { signIn } = useAuth();

  const handleLogin = async () => {
    try {
      const token = await loginRequest(email, password);
      await signIn(token);
    } catch (e: any) { 
      alert(e.message); 
    }
  };

  return (
    <View style={styles.center}>
      <TextInput 
        placeholder="Email" 
        value={email} 
        onChangeText={setEmail} 
        style={styles.input} 
        autoCapitalize="none"
      />
      <TextInput 
        placeholder="Password" 
        value={password} 
        onChangeText={setPassword} 
        secureTextEntry 
        style={styles.input} 
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
};

const ProfileScreen = () => {
  const { token } = useAuth();
  return (
    <View style={styles.center}>
      <Text style={{fontSize: 18, fontWeight: 'bold'}}>Ви авторизовані!</Text>
      <Text style={{color: 'gray', marginTop: 10, textAlign: 'center'}}>
        Ваш токен:{"\n"}{token}
      </Text>
    </View>
  );
};

export const Routes = () => {
  const { token, isLoading, signOut } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <NavigationIndependentTree>
      <NavigationContainer>
        <Stack.Navigator>
          {token ? (
            <Stack.Screen 
              name="AppStack" 
              component={ProfileScreen} 
              options={{ 
                title: 'Мій Профіль',
                headerRight: () => <Button onPress={signOut} title="Вихід" color="red" />
              }} 
            />
          ) : (
            <Stack.Screen 
              name="AuthStack" 
              component={LoginScreen} 
              options={{ title: 'Авторизація' }} 
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </NavigationIndependentTree>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  input: { borderBottomWidth: 1, marginBottom: 20, padding: 10, width: '100%' }
});