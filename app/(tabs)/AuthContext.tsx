import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextData {
  token: string | null;
  isLoading: boolean;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const storedToken = await AsyncStorage.getItem('@token');
      if (storedToken) setToken(storedToken);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const signIn = async (userToken: string) => {
    setToken(userToken);
    await AsyncStorage.setItem('@token', userToken);
  };

  const signOut = async () => {
    setToken(null);
    await AsyncStorage.removeItem('@token');
  };

  return (
    <AuthContext.Provider value={{ token, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);