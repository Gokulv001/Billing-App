import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import api from '../services/api';
import { useState } from 'react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!email) {
      return Alert.alert('Please enter your email');
    }

    setLoading(true);
    try {
      await api.post('/admin/forgot-password', { email });
      Alert.alert('OTP Sent', 'Check your email for the OTP');
      router.push({ pathname: '/verify-otp', params: { email } });
    } catch (err: any) {
      Alert.alert(
        'Error',
        err.response?.data?.message || 'Failed to send OTP'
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
        <Text style={styles.heading}>Forgot Password</Text>
        <Text style={styles.subheading}>
          Enter your registered email to receive an OTP
        </Text>

        <InputField
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          icon="mail-outline"
        />

        <CustomButton
          title="Send OTP"
          onPress={handleSendOTP}
          loading={loading}
        />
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
    fontSize: 22,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },

  subheading: {
    textAlign: 'center',
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
});
