import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

type FormState = {
  businessName: string;
  invoiceId: string;
  address: string;
  email: string;
  phone: string;
  website: string;
  gstNumber: string;
  printType: string;
  terms: string;
  returnPolicy: string;
  footerMessage: string;
  logo: string | null;
};

export default function SettingsScreen() {
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState<FormState>({
    businessName: "",
    invoiceId: "",
    address: "",
    email: "",
    phone: "",
    website: "",
    gstNumber: "",
    printType: "",
    terms: "",
    returnPolicy: "",
    footerMessage: "Thank you visit again",
    logo: null,
  });

  const handleChange = (key: keyof FormState, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const pickLogo = async () => {
    if (!isEditing) return;

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Allow gallery access");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setForm({ ...form, logo: result.assets[0].uri });
    }
  };

  const handleSubmit = () => {
    console.log("Saved Data:", form);
    Alert.alert("Success", "Settings saved successfully");
    setIsEditing(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={80}
    >
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>

          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => (isEditing ? handleSubmit() : setIsEditing(true))}
          >
            <Text style={styles.editBtnText}>
              {isEditing ? "Save" : "Edit Settings"}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
        >
          {/* LOGO UPLOAD */}
          <View style={styles.logoSection}>
            <TouchableOpacity
              style={styles.logoBox}
              onPress={pickLogo}
              activeOpacity={0.7}
            >
              {form.logo ? (
                <Image source={{ uri: form.logo }} style={styles.logoImg} />
              ) : (
                <Text style={styles.logoText}>
                  {isEditing ? "Upload Logo" : "No Logo"}
                </Text>
              )}
            </TouchableOpacity>
            <Text style={styles.logoHint}>Business Logo</Text>
          </View>

          <Input label="Business Name" value={form.businessName} editable={isEditing}
            onChangeText={(v) => handleChange("businessName", v)} />

          <Input label="Invoice ID" value={form.invoiceId} editable={isEditing}
            onChangeText={(v) => handleChange("invoiceId", v)} />

          <Input label="Address" value={form.address} editable={isEditing} multiline
            onChangeText={(v) => handleChange("address", v)} />

          <Input label="Email" value={form.email} editable={isEditing}
            keyboardType="email-address"
            onChangeText={(v) => handleChange("email", v)} />

          <Input label="Phone" value={form.phone} editable={isEditing}
            keyboardType="phone-pad"
            onChangeText={(v) => handleChange("phone", v)} />

          <Input label="Website" value={form.website} editable={isEditing}
            onChangeText={(v) => handleChange("website", v)} />

          <Input label="GST Number" value={form.gstNumber} editable={isEditing}
            onChangeText={(v) => handleChange("gstNumber", v)} />

          <Input label="Print Type" value={form.printType} editable={isEditing}
            placeholder="A4 / Thermal"
            onChangeText={(v) => handleChange("printType", v)} />

          <Input label="Terms & Conditions" value={form.terms} editable={isEditing} multiline
            onChangeText={(v) => handleChange("terms", v)} />

          <Input label="Return Policy" value={form.returnPolicy} editable={isEditing} multiline
            onChangeText={(v) => handleChange("returnPolicy", v)} />

          <Input label="Receipt Footer Message" value={form.footerMessage}
            editable={isEditing} multiline
            onChangeText={(v) => handleChange("footerMessage", v)} />

          <View style={{ height: 80 }} />
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

/* INPUT COMPONENT */
type InputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  editable: boolean;
  multiline?: boolean;
  keyboardType?: "default" | "email-address" | "phone-pad";
  placeholder?: string;
};

const Input = ({
  label,
  value,
  onChangeText,
  editable,
  multiline = false,
  keyboardType = "default",
  placeholder,
}: InputProps) => (
  <View style={styles.inputWrapper}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={[
        styles.input,
        multiline && { height: 80, textAlignVertical: "top" },
        !editable && styles.disabled,
      ]}
      value={value}
      onChangeText={onChangeText}
      editable={editable}
      multiline={multiline}
      keyboardType={keyboardType}
      placeholder={placeholder}
    />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },

  header: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F7F7F7",
    borderBottomWidth: 1,
    borderColor: "#E5E5E5",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  editBtn: {
    backgroundColor: "#6C5CE7",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  editBtnText: { color: "#FFF", fontWeight: "600" },

  form: { padding: 16, paddingBottom: 120 },

  logoSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  logoBox: {
    width: 160,
    height: 80,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },
  logoImg: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    borderRadius: 6,
  },
  logoText: {
    color: "#6B7280",
    fontSize: 13,
  },
  logoHint: {
    marginTop: 6,
    fontSize: 12,
    color: "#6B7280",
  },

  inputWrapper: { marginBottom: 14 },
  label: { marginBottom: 6, fontSize: 13, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 6,
    padding: 10,
  },
  disabled: { backgroundColor: "#F2F2F2" },
});
