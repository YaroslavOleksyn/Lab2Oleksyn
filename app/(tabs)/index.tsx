import { AuthProvider } from './AuthContext';
import { Routes } from './Routes';

export default function Page() {
  return (
    <AuthProvider>
      <Routes />
    </AuthProvider>
  );
}