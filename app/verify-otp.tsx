import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import api from '../services/api';
import { useState } from 'react';

export default function VerifyOTP() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!otp) return Alert.alert('Please enter OTP');

    setLoading(true);
    try {
      await api.post('/admin/verify-otp', { email, otp });
      Alert.alert('Success', 'OTP verified');
      router.replace({ pathname: '/reset-password', params: { email } });
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.message || 'Invalid OTP');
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
        <Text style={styles.heading}>Verify OTP</Text>
        <Text style={styles.subheading}>
          Enter the OTP sent to {email}
        </Text>

        <InputField
          placeholder="Enter OTP"
          value={otp}
          onChangeText={setOtp}
          keyboardType="numeric"
          icon="key-outline"
        />

        <CustomButton
          title="Verify OTP"
          onPress={handleVerify}
          loading={loading}
        />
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
