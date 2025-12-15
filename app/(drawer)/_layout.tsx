import 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import api from '../../services/api';

function CustomDrawerContent(props: any) {
  const [name, setName] = useState('Loading...');
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  // const fetchProfile = async () => {
  //   try {
  //     const res = await api.get('/admin/profile');
  //     setName(res.data.name);
  //     setEmail(res.data.email);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };
 const fetchProfile = async () => {
  // ✅ Pure dummy data
  setName('Admin User');
  setEmail('admin@gmail.com');
};

  return (
    <DrawerContentScrollView {...props}>
      {/* PROFILE HEADER (WHITE) */}
      <TouchableOpacity style={styles.profileContainer}>
        <View style={styles.avatar}>
          <Image
            source={require('../../assets/images/favicon.png')} // 👈 your logo path
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
      </TouchableOpacity>

      {/* MENU LIST */}
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerPosition: 'left',
        drawerStyle: {
          backgroundColor: '#FFFFFF',
          width: 300,
          marginTop: 30,
          marginBottom: 10,
        },
        drawerActiveTintColor: '#111827',
        drawerInactiveTintColor: '#374151',
        drawerLabelStyle: {
          fontSize: 15,
          marginLeft: -5,
          marginBottom: -5,
        },
        drawerItemStyle: {
          borderRadius: 0,
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: 'Home',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
          drawerItemStyle: styles.item,
        }}
      />

      <Drawer.Screen
        name="billing"
        options={{
          title: 'Billing',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="receipt-outline" size={size} color={color} />
          ),
          drawerItemStyle: styles.item,
        }}
      />

      <Drawer.Screen
        name="customers"
        options={{
          title: 'Customers',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={color} />
          ),
          drawerItemStyle: styles.item,
        }}
      />

      <Drawer.Screen
        name="inventory"
        options={{
          title: 'Inventory',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cube-outline" size={size} color={color} />
          ),
          drawerItemStyle: styles.item,
        }}
      />

      <Drawer.Screen
        name="settings"
        options={{
          title: 'Settings',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
          drawerItemStyle: styles.item,
        }}
      />

      <Drawer.Screen
        name="logout"
        options={{
          title: 'Logout',
          drawerIcon: ({ size }) => (
            <Ionicons name="log-out-outline" size={size} color="#DC2626" />
          ),
          drawerLabelStyle: { color: '#DC2626' },
          drawerItemStyle: styles.item,
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#bebbb8ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  email: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  item: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingVertical: 4,
  },
  logo: {
    width: 28,
    height: 28,
  },

});
