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

type Product = {
  id: string;
  name: string;
  sellingPrice: string;
  costPrice: string;
  discount: string;
  tax: string;
  hsn: string;
  quantity: number;
};

type Mode = 'add' | 'view' | 'edit';

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: 'PROD001',
      name: 'iPhone 14',
      sellingPrice: '79999',
      costPrice: '72000',
      discount: '5',
      tax: '18',
      hsn: '8517',
      quantity: 12,
    },
    {
      id: 'PROD002',
      name: 'Samsung Galaxy S23',
      sellingPrice: '69999',
      costPrice: '63000',
      discount: '3',
      tax: '18',
      hsn: '8517',
      quantity: 8,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState<Mode>('add');

  const [form, setForm] = useState<Product>({
    id: '',
    name: '',
    sellingPrice: '',
    costPrice: '',
    discount: '',
    tax: '',
    hsn: '',
    quantity: 0,
  });

  /* ================= ACTIONS ================= */

  const openAdd = () => {
    setForm({
      id: `PROD${Date.now()}`,
      name: '',
      sellingPrice: '',
      costPrice: '',
      discount: '',
      tax: '',
      hsn: '',
      quantity: 1,
    });
    setMode('add');
    setShowModal(true);
  };

  const openView = (item: Product) => {
    setForm(item);
    setMode('view');
    setShowModal(true);
  };

  const deleteProduct = (id: string) => {
    Alert.alert(
      'Delete Product',
      'Are you sure you want to delete this product?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () =>
            setProducts(products.filter((p) => p.id !== id)),
        },
      ]
    );
  };

  const saveProduct = () => {
    if (!form.name || !form.sellingPrice || !form.costPrice) {
      return Alert.alert('Required fields missing');
    }

    if (mode === 'edit') {
      setProducts(
        products.map((p) => (p.id === form.id ? form : p))
      );
    } else {
      setProducts([...products, form]);
    }

    setShowModal(false);
  };

  /* ================= UI ================= */

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Inventory Management</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {products.length} Products
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.addBtn} onPress={openAdd}>
          <Ionicons name="add" size={18} color="#fff" />
          <Text style={styles.addText}>Add Product</Text>
        </TouchableOpacity>
      </View>

      {/* TABLE */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <View style={styles.tableHeader}>
            <Text style={styles.th}>S.NO</Text>
            <Text style={styles.th}>PRODUCT ID</Text>
            <Text style={styles.th}>PRODUCT NAME</Text>
            <Text style={styles.th}>QUANTITY</Text>
            <Text style={styles.th}>ACTIONS</Text>
          </View>
        )}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>{index + 1}</Text>
            <Text style={styles.cellId}>{item.id}</Text>
            <Text style={styles.cell}>{item.name}</Text>
            <Text style={styles.cellQty}>{item.quantity}</Text>

            <View style={styles.actions}>
              {/* VIEW */}
              <TouchableOpacity onPress={() => openView(item)}>
                <Ionicons name="eye" size={18} color="#0EA5E9" />
              </TouchableOpacity>

              {/* DELETE */}
              <TouchableOpacity
                onPress={() => deleteProduct(item.id)}
              >
                <Ionicons
                  name="trash-outline"
                  size={18}
                  color="#EF4444"
                />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* MODAL */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            {/* MODAL HEADER */}
            <View style={styles.modalTop}>
              <View>
                <Text style={styles.modalTitle}>
                  {mode === 'add'
                    ? 'Add New Product'
                    : mode === 'edit'
                    ? 'Edit Product'
                    : 'Product Details'}
                </Text>
                <Text style={styles.modalSub}>
                  Complete product information
                </Text>
              </View>

              {/* TOP RIGHT BUTTON */}
              {mode === 'view' ? (
                <TouchableOpacity onPress={() => setMode('edit')}>
                  <Ionicons
                    name="create-outline"
                    size={22}
                    color="#2563EB"
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => setShowModal(false)}
                >
                  <Ionicons name="close" size={22} />
                </TouchableOpacity>
              )}
            </View>

            {/* FORM (UNCHANGED DESIGN) */}
            <View style={styles.formRow}>
              <View style={styles.field}>
                <Text style={styles.label}>Product Name *</Text>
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
                <Text style={styles.label}>Selling Price *</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  keyboardType="number-pad"
                  value={form.sellingPrice}
                  onChangeText={(t) =>
                    setForm({ ...form, sellingPrice: t })
                  }
                />
              </View>
            </View>

            <View style={styles.formRow}>
              <View style={styles.field}>
                <Text style={styles.label}>Discount</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  value={form.discount}
                  onChangeText={(t) =>
                    setForm({ ...form, discount: t })
                  }
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Cost Price *</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  keyboardType="number-pad"
                  value={form.costPrice}
                  onChangeText={(t) =>
                    setForm({ ...form, costPrice: t })
                  }
                />
              </View>
            </View>

            <View style={styles.formRow}>
              <View style={styles.field}>
                <Text style={styles.label}>Tax Percentage</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  value={form.tax}
                  onChangeText={(t) =>
                    setForm({ ...form, tax: t })
                  }
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>HSN Code</Text>
                <TextInput
                  style={styles.input}
                  editable={mode !== 'view'}
                  value={form.hsn}
                  onChangeText={(t) =>
                    setForm({ ...form, hsn: t })
                  }
                />
              </View>
            </View>

            {/* FOOTER */}
            <View style={styles.footer}>
              <TouchableOpacity
                style={[styles.footerBtn, styles.closeBtn]}
                onPress={() => setShowModal(false)}
              >
                <Text>Close</Text>
              </TouchableOpacity>

              {mode !== 'view' && (
                <TouchableOpacity
                  style={[styles.footerBtn, styles.saveBtn]}
                  onPress={saveProduct}
                >
                  <Text style={styles.saveText}>
                    {mode === 'edit'
                      ? 'Update Product'
                      : 'Add Product'}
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

/* ================= STYLES (UNCHANGED) ================= */

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#4F46E5' },
  badge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: { color: '#166534', fontWeight: '600' },
  addBtn: {
    flexDirection: 'row',
    backgroundColor: '#2563EB',
    padding: 10,
    borderRadius: 10,
  },
  addText: { color: '#fff', marginLeft: 6 },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    paddingVertical: 12,
    borderRadius: 10,
  },
  th: { flex: 1, textAlign: 'center', fontWeight: '700' },
  row: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 12,
    marginTop: 8,
    borderRadius: 10,
  },
  cell: { flex: 1, textAlign: 'center' },
  cellId: {
    flex: 1,
    textAlign: 'center',
    backgroundColor: '#DBEAFE',
    borderRadius: 20,
  },
  cellQty: {
    flex: 1,
    textAlign: 'center',
    backgroundColor: '#DCFCE7',
    borderRadius: 20,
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
    borderRadius: 16,
    padding: 20,
  },
  modalTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4F46E5',
  },
  modalSub: { color: '#6B7280', marginTop: 4 },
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
    gap: 12,
    marginTop: 16,
  },
  footerBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  closeBtn: { backgroundColor: '#E5E7EB' },
  saveBtn: { backgroundColor: '#A78BFA' },
  saveText: { color: '#fff', fontWeight: '700' },
});
