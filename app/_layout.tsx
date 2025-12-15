import { Stack } from 'expo-router';
import '../index.css';

import { useEffect, useState } from 'react';
import { getToken } from '../utils/storage';

export default function RootLayout() {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getToken();
      setIsAuthenticated(!!token);
      setLoading(false);
    };
    checkAuth();
  }, []);

  // ✅ IMPORTANT FIX
  // Do NOT return View / ActivityIndicator here
  if (loading) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <>
          {/* Public / Auth screens */}
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="forgot-password" />
          <Stack.Screen name="verify-otp" />
          <Stack.Screen name="reset-password" />
        </>
      ) : (
        <>
          {/* Private / App screens */}
          <Stack.Screen name="(drawer)" />

          {/* Redirect index to drawer */}
          <Stack.Screen
            name="index"
            options={{ animation: 'none' }}
            redirect
          />
        </>
      )}
    </Stack>
  );
}
