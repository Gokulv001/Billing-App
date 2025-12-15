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

export default function ResetPassword() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!newPassword || !confirmPassword) {
      return Alert.alert('Please fill all fields');
    }

    if (newPassword !== confirmPassword) {
      return Alert.alert('Passwords do not match');
    }

    setLoading(true);
    try {
      await api.post('/admin/update-password', {
        email,
        newPassword,
        confirmPassword,
      });

      Alert.alert('Success', 'Password updated successfully!');
      router.replace('/login');
    } catch (err: any) {
      Alert.alert(
        'Error',
        err.response?.data?.message || 'Failed to update password'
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
        <Text style={styles.heading}>Reset Password</Text>
        <Text style={styles.subheading}>
          Create a new secure password
        </Text>

        <InputField
          placeholder="New Password"
          value={newPassword}
          onChangeText={setNewPassword}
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
          title="Update Password"
          onPress={handleReset}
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
