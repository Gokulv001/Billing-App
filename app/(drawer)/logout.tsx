import { useEffect } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import api from '../../services/api';
import { removeToken } from '../../utils/storage';

export default function Logout() {
  useEffect(() => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: () => router.back(),
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.post('/logout');
            } catch {}

            await removeToken();
            router.replace('/login');
          },
        },
      ]
    );
  }, []);

  return null;
}
