import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

type Invoice = {
  id: string;
  invoiceId: string;
  date: string;
  customer: string;
  email: string;
  paymentMethod: string;
  products: Product[];
  paid: number;
  due: number;
  total: number;
  status: 'paid' | 'pending' | 'overdue';
};

type Product = {
  id: string;
  name: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
  total: number;
};

type Customer = {
  id: string;
  name: string;
  email: string;
};

const sampleInvoices: Invoice[] = [
  {
    id: '1',
    invoiceId: 'INV-2023-001',
    date: '2023-12-01',
    customer: 'John Doe',
    email: 'john@example.com',
    paymentMethod: 'credit',
    products: [
      { id: 'p1', name: 'T-Shirt', size: 'M', color: 'Blue', quantity: 5, price: 1000, total: 5000 },
    ],
    paid: 5000,
    due: 0,
    total: 5000,
    status: 'paid',
  },
  {
    id: '2',
    invoiceId: 'INV-2023-002',
    date: '2023-12-05',
    customer: 'Jane Smith',
    email: 'jane@example.com',
    paymentMethod: 'upi',
    products: [
      { id: 'p2', name: 'Jeans', size: '32', color: 'Black', quantity: 2, price: 2500, total: 5000 },
    ],
    paid: 3000,
    due: 2000,
    total: 5000,
    status: 'pending',
  },
  {
    id: '3',
    invoiceId: 'INV-2023-003',
    date: '2023-11-28',
    customer: 'Robert Johnson',
    email: 'robert@example.com',
    paymentMethod: 'bank',
    products: [
      { id: 'p3', name: 'Jacket', size: 'L', color: 'Red', quantity: 1, price: 7500, total: 7500 },
    ],
    paid: 0,
    due: 7500,
    total: 7500,
    status: 'overdue',
  },
];

const sampleCustomers: Customer[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
  { id: '3', name: 'Robert Johnson', email: 'robert@example.com' },
  { id: '4', name: 'Sarah Williams', email: 'sarah@example.com' },
];

const paymentMethods = [
  { id: 'credit', label: 'Credit Card', icon: 'card-outline' },
  { id: 'bank', label: 'Bank Transfer', icon: 'business-outline' },
  { id: 'cash', label: 'Cash', icon: 'cash-outline' },
  { id: 'upi', label: 'UPI', icon: 'phone-portrait-outline' },
];

export default function BillingPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(sampleInvoices);
  const [mode, setMode] = useState<'list' | 'create' | 'edit'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'paid' | 'pending' | 'overdue'>('all');

  const [invoiceNumber, setInvoiceNumber] = useState('GK-001');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('');
  const [products, setProducts] = useState<Product[]>([
    { id: Date.now().toString(), name: '', size: '', color: '', quantity: 1, price: 0, total: 0 },
  ]);
  const [showCustomerModal, setShowCustomerModal] = useState(false);

  const startCreate = () => {
    setMode('create');
    setEditingId(null);
    setInvoiceNumber(generateInvoiceNumber());
    setDate(new Date());
    setCustomerName('');
    setCustomerEmail('');
    setSelectedPayment('');
    setProducts([{ id: Date.now().toString(), name: '', size: '', color: '', quantity: 1, price: 0, total: 0 }]);
  };

  const startEdit = (id: string) => {
    const invoice = invoices.find(inv => inv.id === id);
    if (!invoice) return;

    setMode('edit');
    setEditingId(id);
    setInvoiceNumber(invoice.invoiceId);
    setDate(new Date(invoice.date));
    setCustomerName(invoice.customer);
    setCustomerEmail(invoice.email);
    setSelectedPayment(invoice.paymentMethod);
    setProducts(invoice.products.map(p => ({ ...p })));
  };

  const goBackToList = () => {
    setMode('list');
  };

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch =
      invoice.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.invoiceId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || invoice.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDeleteInvoice = (id: string) => {
    Alert.alert('Delete Invoice', 'Are you sure you want to delete this invoice?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setInvoices(prev => prev.filter(inv => inv.id !== id)),
      },
    ]);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return '#10B981';
      case 'pending': return '#F59E0B';
      case 'overdue': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Paid';
      case 'pending': return 'Pending';
      case 'overdue': return 'Overdue';
      default: return 'Unknown';
    }
  };

  const calculateTotal = () => {
    return products.reduce((sum, p) => sum + p.total, 0);
  };

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: '',
      size: '',
      color: '',
      quantity: 1,
      price: 0,
      total: 0,
    };
    setProducts([...products, newProduct]);
  };

  const removeProduct = (id: string) => {
    if (products.length === 1) {
      Alert.alert('Cannot Remove', 'At least one product is required');
      return;
    }
    setProducts(products.filter(p => p.id !== id));
  };

  const updateProduct = (id: string, field: keyof Product, value: string | number) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        const updated = { ...p, [field]: value };
        if (field === 'quantity' || field === 'price') {
          updated.total = (updated.quantity as number) * (updated.price as number);
        }
        return updated;
      }
      return p;
    }));
  };

  const generateInvoiceNumber = () => {
    const randomNum = Math.floor(Math.random() * 1000 + 1);
    return `GK-${String(randomNum).padStart(3, '0')}`;
  };

  const handleSaveInvoice = () => {
    if (!customerName.trim()) {
      Alert.alert('Error', 'Please enter customer name');
      return;
    }
    if (!selectedPayment) {
      Alert.alert('Error', 'Please select payment method');
      return;
    }
    const hasEmptyProduct = products.some(p => !p.name.trim() || p.price <= 0);
    if (hasEmptyProduct) {
      Alert.alert('Error', 'Please fill all product details correctly');
      return;
    }

    const total = calculateTotal();
    const newInvoice: Invoice = {
      id: mode === 'edit' && editingId ? editingId : Date.now().toString(),
      invoiceId: invoiceNumber,
      date: date.toISOString().split('T')[0],
      customer: customerName,
      email: customerEmail,
      paymentMethod: selectedPayment,
      products: products,
      total,
      paid: mode === 'edit' ? invoices.find(i => i.id === editingId)?.paid ?? 0 : 0,
      due: mode === 'edit' ? invoices.find(i => i.id === editingId)?.due ?? total : total,
      status: mode === 'edit' ? invoices.find(i => i.id === editingId)?.status ?? 'pending' : 'pending',
    };

    if (mode === 'edit' && editingId) {
      setInvoices(prev => prev.map(inv => (inv.id === editingId ? newInvoice : inv)));
    } else {
      setInvoices(prev => [...prev, newInvoice]);
    }

    Alert.alert('Success', `Invoice ${mode === 'edit' ? 'updated' : 'created'} successfully!`, [
      { text: 'OK', onPress: goBackToList },
    ]);
  };

  const selectCustomer = (customer: Customer) => {
    setCustomerName(customer.name);
    setCustomerEmail(customer.email);
    setShowCustomerModal(false);
  };

  const renderProductRow = ({ item }: { item: Product }) => (
    <View key={item.id} style={styles.productRow}>
      <TextInput
        style={[styles.input, styles.smallInput]}
        placeholder="Item name"
        value={item.name}
        onChangeText={text => updateProduct(item.id, 'name', text)}
      />
      <TextInput
        style={[styles.input, styles.smallInput]}
        placeholder="Size"
        value={item.size}
        onChangeText={text => updateProduct(item.id, 'size', text)}
      />
      <TextInput
        style={[styles.input, styles.smallInput]}
        placeholder="Color"
        value={item.color}
        onChangeText={text => updateProduct(item.id, 'color', text)}
      />
      <TextInput
        style={[styles.input, styles.smallInput]}
        placeholder="Qty"
        keyboardType="numeric"
        value={item.quantity.toString()}
        onChangeText={text => updateProduct(item.id, 'quantity', parseInt(text) || 0)}
      />
      <TextInput
        style={[styles.input, styles.smallInput]}
        placeholder="Price"
        keyboardType="numeric"
        value={item.price.toString()}
        onChangeText={text => updateProduct(item.id, 'price', parseFloat(text) || 0)}
      />
      <View style={styles.totalColumn}>
        <Text style={styles.totalText}>₹{item.total.toFixed(2)}</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteProductButton}
        onPress={() => removeProduct(item.id)}
      >
        <Ionicons name="trash-outline" size={18} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );

  const renderInvoiceItem = ({ item }: { item: Invoice }) => (
    <View style={styles.invoiceCard}>
      <View style={styles.invoiceHeader}>
        <View>
          <Text style={styles.invoiceId}>{item.invoiceId}</Text>
          <Text style={styles.invoiceDate}>{item.date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {getStatusText(item.status)}
          </Text>
        </View>
      </View>

      <View style={styles.customerInfo}>
        <Ionicons name="person-outline" size={16} color="#6B7280" />
        <Text style={styles.customerName}>{item.customer}</Text>
      </View>

      <View style={styles.amountSection}>
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>Total:</Text>
          <Text style={styles.amountValue}>{formatCurrency(item.total)}</Text>
        </View>
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>Paid:</Text>
          <Text style={[styles.amountValue, { color: '#10B981' }]}>{formatCurrency(item.paid)}</Text>
        </View>
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>Due:</Text>
          <Text style={[styles.amountValue, { color: '#EF4444' }]}>{formatCurrency(item.due)}</Text>
        </View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.viewButton]}
          onPress={() => Alert.alert('View Invoice', `Viewing ${item.invoiceId}`)}
        >
          <Ionicons name="eye-outline" size={18} color="#3B82F6" />
          <Text style={styles.viewButtonText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => startEdit(item.id)}
        >
          <Ionicons name="create-outline" size={18} color="#8B5CF6" />
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleDeleteInvoice(item.id)}
        >
          <Ionicons name="trash-outline" size={18} color="#EF4444" />
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (mode === 'list') {
    return (
      <View style={styles.container}>
        {/* List screen remains unchanged */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>All Invoices</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilter(true)}>
              <Ionicons name="filter-outline" size={22} color="#6B7280" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.newInvoiceButton} onPress={startCreate}>
              <Ionicons name="add-circle" size={20} color="#fff" />
              <Text style={styles.newInvoiceText}>New Invoice</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search invoices or customers..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{invoices.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#10B981' }]}>
              {invoices.filter(i => i.status === 'paid').length}
            </Text>
            <Text style={styles.statLabel}>Paid</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#F59E0B' }]}>
              {invoices.filter(i => i.status === 'pending').length}
            </Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#EF4444' }]}>
              {invoices.filter(i => i.status === 'overdue').length}
            </Text>
            <Text style={styles.statLabel}>Overdue</Text>
          </View>
        </View>

        <FlatList
          data={filteredInvoices}
          renderItem={renderInvoiceItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="document-text-outline" size={64} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>No invoices found</Text>
              <Text style={styles.emptyText}>
                {searchQuery || selectedStatus !== 'all'
                  ? 'Try adjusting your search or filter'
                  : 'Create your first invoice by clicking "New Invoice"'}
              </Text>
              {(searchQuery || selectedStatus !== 'all') && (
                <TouchableOpacity
                  style={styles.clearButton}
                  onPress={() => {
                    setSearchQuery('');
                    setSelectedStatus('all');
                  }}
                >
                  <Text style={styles.clearButtonText}>Clear Filters</Text>
                </TouchableOpacity>
              )}
            </View>
          }
        />

        <Modal visible={showFilter} transparent animationType="slide" onRequestClose={() => setShowFilter(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Filter Invoices</Text>
                <TouchableOpacity onPress={() => setShowFilter(false)}>
                  <Ionicons name="close" size={24} color="#374151" />
                </TouchableOpacity>
              </View>
              <Text style={styles.filterLabel}>Status</Text>
              {(['all', 'paid', 'pending', 'overdue'] as const).map(status => (
                <TouchableOpacity
                  key={status}
                  style={[styles.filterOption, selectedStatus === status && styles.filterOptionSelected]}
                  onPress={() => {
                    setSelectedStatus(status);
                    setShowFilter(false);
                  }}
                >
                  <View style={styles.filterOptionRow}>
                    <View
                      style={[
                        styles.statusDot,
                        { backgroundColor: status === 'all' ? '#6B7280' : getStatusColor(status) },
                      ]}
                    />
                    <Text
                      style={[
                        styles.filterOptionText,
                        selectedStatus === status && styles.filterOptionTextSelected,
                      ]}
                    >
                      {status === 'all' ? 'All Invoices' : getStatusText(status)}
                    </Text>
                  </View>
                  {selectedStatus === status && <Ionicons name="checkmark" size={20} color="#7C3AED" />}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formHeader}>
        <TouchableOpacity onPress={goBackToList} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.formHeaderTitle}>
          {mode === 'edit' ? 'Edit Invoice' : 'Create New Invoice'}
        </Text>
      </View>

      <View style={styles.invoiceHeader}>
        <View style={{ marginLeft: 20 }}>
          <Text style={styles.companyName}>GOKUL COMPANY</Text>
          <Text style={styles.invoiceLabel}>Invoice Number: {invoiceNumber}</Text>
          <Text style={styles.gstLabel}>GST Number N/A</Text>
        </View>
        <TouchableOpacity
          style={styles.generateButton}
          onPress={() => setInvoiceNumber(generateInvoiceNumber())}
        >
          <Ionicons name="refresh" size={16} color="#7C3AED" />
          <Text style={styles.generateButtonText}>Generate</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.datePicker} onPress={() => setShowDatePicker(true)}>
        <Ionicons name="calendar-outline" size={18} color="#6B7280" />
        <Text style={styles.dateText}>Date: {date.toLocaleDateString('en-IN')}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          onChange={(event, selected) => {
            setShowDatePicker(false);
            if (selected) setDate(selected);
          }}
        />
      )}

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Customer Information</Text>
          <TouchableOpacity
            style={styles.selectCustomerButton}
            onPress={() => setShowCustomerModal(true)}
          >
            <Ionicons name="people-outline" size={16} color="#7C3AED" />
            <Text style={styles.selectCustomerText}>Select Customer</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <Ionicons name="person-outline" size={20} color="#6B7280" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Enter customer name"
            value={customerName}
            onChangeText={setCustomerName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Ionicons name="mail-outline" size={20} color="#6B7280" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Enter email address"
            value={customerEmail}
            onChangeText={setCustomerEmail}
            keyboardType="email-address"
          />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Products</Text>
          <Text style={styles.productCount}>{products.length} items</Text>
        </View>

        <View style={styles.tableHeader}>
          <Text style={[styles.columnHeader, styles.itemColumn]}>ITEM NAME</Text>
          <Text style={styles.columnHeader}>SIZE</Text>
          <Text style={styles.columnHeader}>COLOR</Text>
          <Text style={styles.columnHeader}>QTY</Text>
          <Text style={styles.columnHeader}>PRICE</Text>
          <Text style={styles.columnHeader}>TOTAL</Text>
          <Text style={styles.columnHeader}>ACTION</Text>
        </View>

        <FlatList
          data={products}
          renderItem={renderProductRow}
          keyExtractor={item => item.id}
          scrollEnabled={false}
        />

        <TouchableOpacity style={styles.addProductButton} onPress={addProduct}>
          <Ionicons name="add-circle-outline" size={20} color="#7C3AED" />
          <Text style={styles.addProductText}>Add Product</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <View style={styles.paymentMethods}>
          {paymentMethods.map(method => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPayment === method.id && styles.paymentMethodSelected,
              ]}
              onPress={() => setSelectedPayment(method.id)}
            >
              <Ionicons
                name={method.icon as any}
                size={20}
                color={selectedPayment === method.id ? '#7C3AED' : '#6B7280'}
              />
              <Text
                style={[
                  styles.paymentMethodText,
                  selectedPayment === method.id && styles.paymentMethodTextSelected,
                ]}
              >
                {method.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.totalSection}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal:</Text>
          <Text style={styles.totalValue}>₹{calculateTotal().toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tax (0%):</Text>
          <Text style={styles.totalValue}>₹0.00</Text>
        </View>
        <View style={[styles.totalRow, styles.grandTotal]}>
          <Text style={styles.grandTotalLabel}>Grand Total:</Text>
          <Text style={styles.grandTotalValue}>₹{calculateTotal().toFixed(2)}</Text>
        </View>
      </View>

      {/* Updated Action Buttons: Centered and moved up */}
      <View style={styles.actionButtonsContainer}>
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.actionButton, styles.saveDraftButton]}
            onPress={() => Alert.alert('Saved', 'Draft saved successfully')}
          >
            <Text style={styles.saveDraftText}>Save as Draft</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.createInvoiceButton]}
            onPress={handleSaveInvoice}
          >
            <Text style={styles.createInvoiceText}>
              {mode === 'edit' ? 'Update Invoice' : 'Create Invoice'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={showCustomerModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCustomerModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Customer</Text>
              <TouchableOpacity onPress={() => setShowCustomerModal(false)}>
                <Ionicons name="close" size={24} color="#374151" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={sampleCustomers}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.customerItem}
                  onPress={() => selectCustomer(item)}
                >
                  <View style={styles.customerAvatar}>
                    <Text style={styles.customerInitial}>
                      {item.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.customerInfo}>
                    <Text style={styles.customerItemName}>{item.name}</Text>
                    <Text style={styles.customerItemEmail}>{item.email}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },

  // List Screen (unchanged)
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: { fontSize: 24, fontWeight: '700', color: '#111827' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  filterButton: { padding: 8, borderRadius: 8, backgroundColor: '#F3F4F6' },
  newInvoiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#7C3AED',
  },
  newInvoiceText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#111827' },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    minWidth: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  statValue: { fontSize: 18, fontWeight: '700', color: '#111827' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  listContainer: { paddingHorizontal: 16, paddingBottom: 20 },
  invoiceCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
  },
  invoiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  invoiceId: { fontSize: 16, fontWeight: '600', color: '#111827' },
  invoiceDate: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: '500' },
  customerInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  customerName: { fontSize: 14, color: '#374151', marginLeft: 6 },
  amountSection: { backgroundColor: '#F9FAFB', borderRadius: 8, padding: 12, marginBottom: 16 },
  amountRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  amountLabel: { fontSize: 14, color: '#6B7280' },
  amountValue: { fontSize: 14, fontWeight: '600', color: '#111827' },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',   // Center the buttons
    gap: 16,
    paddingHorizontal: 20,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    maxWidth: 180,   // Limit width so they don't stretch too wide
  },
  viewButton: { backgroundColor: '#EFF6FF' },
  viewButtonText: { color: '#3B82F6', fontSize: 12, fontWeight: '500' },
  editButton: { backgroundColor: '#F5F3FF' },
  editButtonText: { color: '#8B5CF6', fontSize: 12, fontWeight: '500' },
  deleteButton: { backgroundColor: '#FEF2F2' },
  deleteButtonText: { color: '#EF4444', fontSize: 12, fontWeight: '500' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60, paddingHorizontal: 20 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: '#374151', marginTop: 16, marginBottom: 8 },
  emptyText: { fontSize: 14, color: '#6B7280', textAlign: 'center', marginBottom: 16 },
  clearButton: { paddingVertical: 8, paddingHorizontal: 16, backgroundColor: '#7C3AED', borderRadius: 6 },
  clearButtonText: { color: '#fff', fontWeight: '500', fontSize: 14 },

  // Modals
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: { fontSize: 20, fontWeight: '600', color: '#111827' },
  filterLabel: { fontSize: 14, fontWeight: '500', color: '#6B7280', marginTop: 20, marginBottom: 12 },
  filterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  filterOptionSelected: { backgroundColor: '#F5F3FF' },
  filterOptionRow: { flexDirection: 'row', alignItems: 'center' },
  statusDot: { width: 10, height: 10, borderRadius: 5, marginRight: 12 },
  filterOptionText: { fontSize: 16, color: '#374151' },
  filterOptionTextSelected: { color: '#7C3AED', fontWeight: '500' },

  // Form Screen
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#7C3AED',
  },
  backButton: { marginRight: 12 },
  formHeaderTitle: { fontSize: 20, fontWeight: '600', color: '#fff' },
  companyName: { fontSize: 18, fontWeight: '700', color: '#111827' },
  invoiceLabel: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  gstLabel: { fontSize: 14, color: '#6B7280', marginTop: 2 },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F5F3FF',
    borderRadius: 6,
  },
  generateButtonText: { color: '#7C3AED', fontSize: 12, fontWeight: '500' },
  datePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  dateText: { fontSize: 14, color: '#6B7280', marginLeft: 8 },
  section: { backgroundColor: '#fff', marginTop: 8, paddingHorizontal: 20, paddingVertical: 16 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  productCount: { fontSize: 14, color: '#6B7280' },
  selectCustomerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F5F3FF',
    borderRadius: 6,
  },
  selectCustomerText: { color: '#7C3AED', fontSize: 12, fontWeight: '500' },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, paddingVertical: 12, fontSize: 14, color: '#111827' },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginBottom: 8,
  },
  columnHeader: { fontSize: 12, fontWeight: '600', color: '#6B7280', textAlign: 'center', flex: 1 },
  itemColumn: { flex: 2, textAlign: 'left' },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  smallInput: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 4,
    fontSize: 12,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 4,
    marginHorizontal: 2,
  },
  totalColumn: { flex: 1, alignItems: 'center' },
  totalText: { fontSize: 12, fontWeight: '600', color: '#111827' },
  deleteProductButton: { padding: 4, marginLeft: 4 },
  addProductButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#7C3AED',
    borderStyle: 'dashed',
    borderRadius: 8,
  },
  addProductText: { color: '#7C3AED', fontSize: 14, fontWeight: '500' },
  paymentMethods: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 12 },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    flex: 1,
    minWidth: '45%',
    justifyContent: 'center',
  },
  paymentMethodSelected: { backgroundColor: '#F5F3FF', borderColor: '#7C3AED' },
  paymentMethodText: { fontSize: 14, color: '#6B7280' },
  paymentMethodTextSelected: { color: '#7C3AED', fontWeight: '500' },
  totalSection: { backgroundColor: '#fff', marginTop: 8, paddingHorizontal: 20, paddingVertical: 16 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  totalLabel: { fontSize: 14, color: '#6B7280' },
  totalValue: { fontSize: 14, fontWeight: '600', color: '#111827' },
  grandTotal: { marginTop: 8, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  grandTotalLabel: { fontSize: 16, fontWeight: '600', color: '#111827' },
  grandTotalValue: { fontSize: 20, fontWeight: '700', color: '#7C3AED' },

  // New centered container for action buttons
  actionButtonsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,   // Reduced from 20 → moved up
    backgroundColor: '#fff',
    marginTop: 4,         // Less gap from total section
    alignItems: 'center', // Ensures inner row is centered
  },

  saveDraftButton: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  saveDraftText: { color: '#374151', fontSize: 14, fontWeight: '600' },
  createInvoiceButton: { backgroundColor: '#7C3AED' },
  createInvoiceText: { color: '#fff', fontSize: 14, fontWeight: '600' },

  // Customer Modal
  customerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  customerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  customerInitial: { color: '#fff', fontSize: 16, fontWeight: '600' },
  customerItemName: { fontSize: 16, fontWeight: '500', color: '#111827' },
  customerItemEmail: { fontSize: 14, color: '#6B7280', marginTop: 2 },
});