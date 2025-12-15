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
import { useState } from 'react';

export default function Signup() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !phone || !email || !password || !confirmPassword) {
      return Alert.alert('Please fill all fields');
    }

    if (password !== confirmPassword) {
      return Alert.alert('Passwords do not match');
    }

    setLoading(true);
    try {
      await api.post('/admin/register', {
        name,
        phone,
        email,
        password,
        confirmPassword,
      });

      Alert.alert('Success', 'Registration successful! Please login.');
      router.replace('/login');
    } catch (err: any) {
      Alert.alert(
        'Error',
        err.response?.data?.message || 'Registration failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* 🔹 LOGO */}
      <Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* 🔹 CARD */}
      <View style={styles.card}>
        <Text style={styles.heading}>
          Create your account to get started.
        </Text>

        <InputField
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          icon="person-outline"
        />

        <InputField
          placeholder="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          icon="call-outline"
        />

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

        <InputField
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          icon="lock-closed-outline"
        />

        <CustomButton
          title="Sign Up"
          onPress={handleSignup}
          loading={loading}
        />

        <Text style={styles.loginText}>
          Already have an account?{' '}
          <Link href="/login">
            <Text style={styles.loginLink}>Login</Text>
          </Link>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF6EC', // same as login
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

  loginText: {
    textAlign: 'center',
    marginTop: 18,
    color: '#374151',
  },

  loginLink: {
    color: '#F97316', // orange link like login
    fontWeight: '600',
  },
});
