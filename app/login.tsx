import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { Link, router } from 'expo-router';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import api from '../services/api';
import { saveToken } from '../utils/storage';
import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // const handleLogin = async () => {
  //   if (!email || !password) {
  //     return Alert.alert('Please fill all fields');
  //   }

  //   setLoading(true);
  //   try {
  //     const res = await api.post('/admin/login', { email, password });
  //     await saveToken(res.data.token);
  //     router.replace('./(drawer)');
  //   } catch (err: any) {
  //     Alert.alert(
  //       'Error',
  //       err.response?.data?.message || 'Login failed'
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };

const handleLogin = async () => {
  if (!email || !password) {
    return Alert.alert('Please fill all fields');
  }

  // ✅ DUMMY ADMIN CREDENTIALS
  if (email !== 'admin@gmail.com' || password !== '123456') {
    return Alert.alert('Invalid email or password');
  }

  setLoading(true);
  try {
    // 🔹 Save dummy token
    router.replace('./(drawer)');
  } catch (error) {
    Alert.alert('Login failed');
  } finally {
    setLoading(false);
  }
};


  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* LOGO */}
      <Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* CARD */}
      <View style={styles.card}>
        <Text style={styles.heading}>
          Please login to access your account securely.
        </Text>

        <InputField
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          icon="mail-outline"
        />

        <InputField
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          icon="lock-closed-outline"
        />

        {/* 🔹 SMALLER BUTTON */}
        <View style={styles.buttonWrapper}>
          <CustomButton
            title="Log In"
            onPress={handleLogin}
            loading={loading}
          />
        </View>

        {/* SIGNUP */}
        <Text style={styles.signup}>
          Don&apos;t have an account?{' '}
          <Link href="/signup" asChild>
            <Text style={styles.signupLink}>Sign up</Text>
          </Link>
        </Text>

        {/* 🔹 FORGOT PASSWORD MOVED DOWN */}
        <Link href="/forgot-password" asChild>
          <Text style={styles.forgot}>🔒 Forgot Password?</Text>
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF6EC',
    justifyContent: 'center',
    padding: 24,
  },

  logo: {
    height: 90,
    marginBottom: 20,
    alignSelf: 'center',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 6,
  },

  heading: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 20,
  },

  /* 🔹 BUTTON SIZE CONTROL */
  buttonWrapper: {
    marginTop: 6,
    marginBottom: 6,
  },

  signup: {
    textAlign: 'center',
    marginTop: 16,
    color: '#374151',
  },

  signupLink: {
    color: '#F97316',
    fontWeight: '600',
  },

  forgot: {
    textAlign: 'center',
    marginTop: 14,
    color: '#F97316',
    fontWeight: '500',
  },
});
