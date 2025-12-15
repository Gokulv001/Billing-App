import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 'CUST001',
      name: 'Gokul',
      email: 'gokulv62637@gmail.com',
      phone: '9566852637',
      address: '123, Erode',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState<'add' | 'view' | 'edit'>('add');

  const [form, setForm] = useState<Customer>({
    id: '',
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  /* ================= ACTIONS ================= */

  const openAdd = () => {
    setForm({
      id: `CUST${Date.now()}`,
      name: '',
      email: '',
      phone: '',
      address: '',
    });
    setMode('add');
    setShowModal(true);
  };

  const openView = (item: Customer) => {
    setForm(item);
    setMode('view');
    setShowModal(true);
  };

  const switchToEdit = () => setMode('edit');

  const saveCustomer = () => {
    setCustomers([...customers, form]);
    setShowModal(false);
  };

  const updateCustomer = () => {
    setCustomers(customers.map(c => (c.id === form.id ? form : c)));
    setShowModal(false);
  };

  const deleteCustomer = (id: string) => {
    Alert.alert('Delete Customer', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () =>
          setCustomers(customers.filter(c => c.id !== id)),
      },
    ]);
  };

  /* ================= UI ================= */

  return (
    <View style={styles.container}>
      {/* PAGE HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Customers Management</Text>

        <TouchableOpacity style={styles.addBtn} onPress={openAdd}>
          <Ionicons name="add" size={18} color="#fff" />
          <Text style={styles.addText}>Add Customer</Text>
        </TouchableOpacity>
      </View>

      {/* TABLE */}
      <FlatList
        data={customers}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <View style={styles.tableHeader}>
            <Text style={styles.th}>S.NO</Text>
            <Text style={styles.th}>CUSTOMER ID</Text>
            <Text style={styles.th}>NAME</Text>
            <Text style={styles.th}>MOBILE</Text>
            <Text style={styles.th}>ACTIONS</Text>
          </View>
        )}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>{index + 1}</Text>
            <Text style={styles.cellId}>{item.id}</Text>
            <Text style={styles.cell}>{item.name}</Text>
            <Text style={styles.cellPhone}>{item.phone}</Text>

            <View style={styles.actions}>
              <TouchableOpacity onPress={() => openView(item)}>
                <Ionicons name="eye" size={18} color="#0EA5E9" />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deleteCustomer(item.id)}>
                <Ionicons name="trash-outline" size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* MODAL */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modalCard}>

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {mode === 'add' ? 'Add New Customer' : 'Customer Details'}
              </Text>

              {mode === 'view' && (
                <TouchableOpacity
                  style={styles.headerBtn}
                  onPress={switchToEdit}
                >
                  <Text style={styles.headerBtnText}>Edit</Text>
                </TouchableOpacity>
              )}
            </View>

            {mode !== 'add' && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoLabel}>Customer ID</Text>
                <Text style={styles.infoValue}>{form.id}</Text>
              </View>
            )}

            <View style={styles.formRow}>
              <View style={styles.field}>
                <Text style={styles.label}>Customer Name *</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  value={form.name}
                  onChangeText={(t) =>
                    setForm({ ...form, name: t })
                  }
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Customer Email</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  value={form.email}
                  onChangeText={(t) =>
                    setForm({ ...form, email: t })
                  }
                />
              </View>
            </View>

            <View style={styles.formRow}>
              <View style={styles.field}>
                <Text style={styles.label}>Phone Number *</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  value={form.phone}
                  onChangeText={(t) =>
                    setForm({ ...form, phone: t })
                  }
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Address</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  value={form.address}
                  onChangeText={(t) =>
                    setForm({ ...form, address: t })
                  }
                />
              </View>
            </View>

            <View style={styles.footer}>
              <TouchableOpacity
                style={[styles.footerBtn, styles.closeBtn]}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>

              {mode !== 'view' && (
                <TouchableOpacity
                  style={[styles.footerBtn, styles.saveBtn]}
                  onPress={mode === 'add' ? saveCustomer : updateCustomer}
                >
                  <Text style={styles.saveText}>
                    {mode === 'add' ? 'Add Customer' : 'Update'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>

          </View>
        </View>
      </Modal>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F8FAFC' },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    alignItems: 'center',
  },

  title: { fontSize: 22, fontWeight: '700', color: '#4F46E5' },

  addBtn: {
    flexDirection: 'row',
    backgroundColor: '#2563EB',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  addText: { color: '#fff', marginLeft: 6, fontWeight: '600' },

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  th: {
    flex: 1,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
  },

  row: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    paddingVertical: 12,
    marginBottom: 8,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
  },

  cell: { flex: 1, textAlign: 'center' },

  cellId: {
    flex: 1,
    textAlign: 'center',
    backgroundColor: '#DBEAFE',
    paddingVertical: 4,
    borderRadius: 20,
    fontWeight: '600',
    color: '#1D4ED8',
  },

  cellPhone: {
    flex: 1,
    textAlign: 'center',
    backgroundColor: '#DCFCE7',
    paddingVertical: 4,
    borderRadius: 20,
    color: '#166534',
    fontWeight: '600',
  },

  actions: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 14,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
  },

  modalCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 16,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2563EB',
  },

  headerBtn: {
    height: 36,
    paddingHorizontal: 16,
    backgroundColor: '#4F46E5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerBtnText: {
    color: '#fff',
    fontWeight: '600',
  },

  infoBlock: { marginBottom: 16 },

  infoLabel: {
    color: '#2563EB',
    fontWeight: '600',
    marginBottom: 4,
  },

  infoValue: { fontSize: 15, fontWeight: '500' },

  formRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },

  field: { flex: 1 },

  label: { fontWeight: '600', marginBottom: 6 },

  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 10,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
    gap: 12,
  },

  footerBtn: {
    height: 44,
    minWidth: 110,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeBtn: {
    backgroundColor: '#E5E7EB',
  },

  closeText: {
    color: '#374151',
    fontWeight: '600',
  },

  saveBtn: {
    backgroundColor: '#22C55E',
  },

  saveText: { color: '#fff', fontWeight: '700' },
});
